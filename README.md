## Basics RAG Project

 1. Create our knowledge
 2. Documents Loading
 3. Chunking
 4. Create Embedding
 5. Store the embedding into our vector DB
 6. Create Query
 7. Retrieve relevant chunk from vector DB
 8. once we retrieve relvant chunk then we will    pass these relevant chunk and Query into LLM 
 9. Generate the final response for our query









Setup the Qdrant account
Create a cluster
Setup the project - empty repo
npm init
Create .env file adn paste the QDRANT_API_KEY and QDRANT_HOST here
git init and add a gitignore file
npm install @qdrant/js-client-rest
connect to qdrant cloud
npm i -D @types/node
Add node type in tsconfig
Creating a collection which is named items
building points array out of data
Upsert point to the collection


