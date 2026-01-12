// Minimal reproduction - pglite with rolldown causes "n is not a function"
import { PGlite } from '@electric-sql/pglite';

const db = new PGlite();
console.log('PGlite instance created');
