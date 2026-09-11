// src/lib/appwrite.js
// Configuração do cliente Appwrite — substituição completa do Firebase
import { Client, Account, Databases } from "appwrite";

export const ENDPOINT    = "https://home.zonaeducacional.org/v1";
export const PROJECT_ID  = "6aa402570030f352e5be";
export const DATABASE_ID = "trilhas";

const client = new Client()
  .setEndpoint(ENDPOINT)
  .setProject(PROJECT_ID);

export const account   = new Account(client);
export const databases = new Databases(client);
export { client };
