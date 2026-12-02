import path from "node:path";

import { loadDocuments } from "./loadDocument.js";
import { chunkDocument } from "./chunkDocument.js";
import { createEmbeddings } from "./createEmbeddings.js";

// Get the correct file path from the project root
const filePath = path.resolve(
    process.cwd(),
    "Docs",
    "sam.txt"
);

console.log("Reading file:", filePath);

const data = await loadDocuments(filePath);

const chunks = chunkDocument(data);

const embeddings = await createEmbeddings(chunks);

console.log("Document loaded successfully!");
console.log("Total chunks:", chunks.length);
console.log("Total embeddings:", embeddings.length);