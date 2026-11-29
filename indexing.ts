
import { QdrantClient } from "@qdrant/js-client-rest";
import "dotenv/config";

// ------------------------------------
// 1. Qdrant Client Configuration
// ------------------------------------

const qdrantHost = process.env.QDRANT_HOST;
const qdrantApiKey = process.env.QDRANT_API_KEY;

if (!qdrantHost || !qdrantApiKey) {
    throw new Error(
        "Missing QDRANT_HOST or QDRANT_API_KEY in your .env file."
    );
}

const client = new QdrantClient({
    url: qdrantHost,
    apiKey: qdrantApiKey,
});

// ------------------------------------
// 2. Collection Configuration
// ------------------------------------

const collectionName = "items";

const embeddingModel = "sentence-transformers/all-minilm-l6-v2";

const vectorSize = 384;

// ------------------------------------
// 3. Restaurant Menu Dataset
// ------------------------------------

type MenuItem = [
    name: string,
    description: string,
    price: string,
    category: string
];

const menuItems: MenuItem[] = [
    [
        "Pad Thai with Tofu",
        "Stir-fried rice noodles with tofu bean sprouts scallions and crushed peanuts in traditional tamarind sauce",
        "$13.95",
        "Noodles"
    ],
    [
        "Grilled Salmon Fillet",
        "Wild-caught Atlantic salmon grilled with lemon butter and fresh herbs served with seasonal vegetables",
        "$24.50",
        "Seafood Entrees"
    ],
    [
        "Mushroom Risotto",
        "Creamy arborio rice with mixed mushrooms parmesan truffle oil and fresh thyme",
        "$16.75",
        "Vegetarian"
    ],
    [
        "Bibimbap Bowl",
        "Korean rice bowl with seasoned vegetables fried egg gochujang sauce and choice of protein",
        "$14.50",
        "Korean Bowls"
    ],
    [
        "Falafel Wrap",
        "Crispy chickpea fritters with hummus tahini cucumber tomato and pickled vegetables in warm pita",
        "$11.25",
        "Mediterranean"
    ],
    [
        "Shrimp Tacos",
        "Three soft tacos with grilled shrimp cabbage slaw chipotle aioli and fresh lime",
        "$13.00",
        "Tacos"
    ],
    [
        "Vegetable Curry",
        "Mixed vegetables in aromatic coconut curry sauce with jasmine rice and naan bread",
        "$12.95",
        "Indian Curries"
    ],
    [
        "Tuna Poke Bowl",
        "Fresh ahi tuna with avocado edamame cucumber seaweed salad over sushi rice with spicy mayo",
        "$16.50",
        "Poke Bowls"
    ],
    [
        "Margherita Pizza",
        "Fresh mozzarella san marzano tomatoes basil and extra virgin olive oil on wood-fired crust",
        "$14.00",
        "Pizza"
    ],
    [
        "Chicken Tikka Masala",
        "Tandoori chicken in creamy tomato sauce with aromatic spices served with basmati rice",
        "$15.95",
        "Indian Entrees"
    ],
    [
        "Greek Salad",
        "Romaine lettuce tomatoes cucumbers kalamata olives feta cheese red onion with lemon oregano dressing",
        "$10.50",
        "Salads"
    ],
    [
        "Lobster Roll",
        "Fresh Maine lobster meat with light mayo on toasted buttery roll served with chips",
        "$22.00",
        "Seafood Sandwiches"
    ],
    [
        "Quinoa Buddha Bowl",
        "Organic quinoa with roasted chickpeas kale sweet potato tahini dressing and hemp seeds",
        "$13.50",
        "Healthy Bowls"
    ],
    [
        "Beef Pho",
        "Traditional Vietnamese beef noodle soup with rice noodles fresh herbs bean sprouts and lime",
        "$12.75",
        "Noodle Soups"
    ],
    [
        "Eggplant Parmesan",
        "Breaded eggplant layered with marinara mozzarella and parmesan served with pasta",
        "$15.25",
        "Italian Entrees"
    ],
    [
        "Crab Cakes",
        "Maryland-style lump crab cakes with remoulade sauce and mixed greens",
        "$18.50",
        "Seafood Appetizers"
    ],
    [
        "Tofu Stir Fry",
        "Crispy tofu with broccoli bell peppers snap peas in garlic ginger sauce over steamed rice",
        "$12.50",
        "Vegetarian Entrees"
    ],
    [
        "Salmon Sushi Platter",
        "12 pieces of fresh salmon nigiri and sashimi with wasabi pickled ginger and soy sauce",
        "$19.95",
        "Sushi"
    ],
    [
        "Caprese Sandwich",
        "Fresh mozzarella tomatoes basil pesto balsamic glaze on ciabatta bread",
        "$11.75",
        "Sandwiches"
    ],
    [
        "Tom Yum Soup",
        "Spicy and sour Thai soup with shrimp lemongrass galangal mushrooms and kaffir lime leaves",
        "$11.50",
        "Soups"
    ],
    [
        "Lentil Dal",
        "Red lentils simmered with turmeric cumin coriander served with rice and naan",
        "$11.95",
        "Vegan Entrees"
    ],
    [
        "Fish and Chips",
        "Beer-battered cod with crispy fries malt vinegar and tartar sauce",
        "$16.00",
        "British Classics"
    ],
    [
        "Veggie Burger",
        "House-made black bean and quinoa patty with avocado sprouts tomato on brioche bun",
        "$13.25",
        "Burgers"
    ],
    [
        "Miso Ramen",
        "Rich miso broth with ramen noodles soft-boiled egg bamboo shoots nori and scallions",
        "$14.50",
        "Ramen"
    ],
    [
        "Stuffed Bell Peppers",
        "Roasted bell peppers filled with rice vegetables herbs and melted cheese",
        "$13.75",
        "Vegetarian Entrees"
    ],
    [
        "Scallop Risotto",
        "Pan-seared sea scallops over creamy parmesan risotto with white wine and lemon",
        "$26.50",
        "Seafood Specials"
    ],
    [
        "Spring Rolls",
        "Fresh rice paper rolls with vegetables tofu rice noodles herbs and peanut dipping sauce",
        "$8.95",
        "Appetizers"
    ],
    [
        "Oyster Po Boy",
        "Fried oysters with lettuce tomato pickles and remoulade on french bread",
        "$15.50",
        "Sandwiches"
    ],
    [
        "Portobello Mushroom Steak",
        "Grilled portobello cap marinated in balsamic with roasted vegetables and quinoa",
        "$14.95",
        "Vegan Entrees"
    ],
    [
        "Coconut Shrimp",
        "Jumbo shrimp breaded in shredded coconut served with sweet chili sauce",
        "$14.25",
        "Seafood Appetizers"
    ],
];

// ------------------------------------
// 4. Create Collection If Not Exists
// ------------------------------------

async function createCollection() {

    const { collections } = await client.getCollections();

    const collectionExists = collections.some(
        (collection) => collection.name === collectionName
    );

    if (!collectionExists) {

        await client.createCollection(collectionName, {
            vectors: {
                size: vectorSize,
                distance: "Cosine",
            },
        });

        console.log("Collection created successfully!");

    } else {

        console.log("Collection already exists!");
    }
}

// ------------------------------------
// 5. Generate Points for Qdrant
// ------------------------------------

function generatePoints() {

    const points = menuItems.map(
        ([name, description, price, category], index) => ({

            id: index + 1,

            vector: {
                text: `${name} ${description}`,
                model: embeddingModel,
            },

            payload: {
                item_name: name,
                description: description,
                price: price,
                category: category,
            },
        })
    );

    return points;
}

// ------------------------------------
// 6. Insert Points into Qdrant
// ------------------------------------

async function indexMenuItems() {

    try {

        console.log("Connecting to Qdrant...");

        await createCollection();

        console.log("Preparing menu items...");

        const points = generatePoints();

        console.log(`Total menu items: ${points.length}`);

        console.log("Generating embeddings and indexing data...");

        await client.upsert(collectionName, {
            wait: true,
            points: points,
        });

        console.log("Menu items indexed successfully!");

        console.log(`Collection: ${collectionName}`);

        console.log(`Total indexed items: ${points.length}`);

    } catch (error) {

        console.error("Indexing failed:");

        console.error(error);

        process.exitCode = 1;
    }
}

// ------------------------------------
// 7. Execute Indexing Pipeline
// ------------------------------------

indexMenuItems();
