## Backup Database
To set up database with initial data, certain queries must first be run. These queries link to some tables in the backup database (CSEI_BC365). These queries/function are not included in this repository; ask the maintainer for them.

`CustomerTransaction` creates a unified view of customers and their transactions
`CustomerBalance` is a function that calculates the account balance for each member
`move_members_to_db` is a query that copies and moves members to the custom database (`csei_database`) from the backup database