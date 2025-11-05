### 🌴Active Branches:

- main
- pghs-p3/admin-login-token [no authetication middleware]



🔲 run code: 
- first make an `env` file and paste the code from `.env.local`
- npm install
- npm run dev

---

### 🩺 🏥 HealthSync: PERN
**TypeScript,NodeJS, Express,, WEB RTC (via Agora.io), and PostgreSQL**

🚑 Smart Health Management System | Patient–Doctor Communication Platform


---



**Web Application Requirements**

**HealthSync** is a robust and comprehensive HealthSync management system designed
to streamline communication and appointment processes between patients, doctors,
and administrators. The system incorporates cutting-edge technologies such as
`NodeJS, Express, Prisma, WEB RTC (via Agora.io), and PostgreSQL `for efficient and
secure data management

### 1. **Technologies**
---
- `NodeJS and Express:` Used for server-side application development.
- `WEB RTC (Agora.io):` Third-party service for real-time communication between
doctors and patients.
- `Prisma:` ORM (Object-Relational Mapping) tool for database management.
- `PostgreSQL:` Database management system.
- `Nextjs:` A React Framework for building applications.


### 2. User Roles and Functionalities
---
**2.1 Admin**
-  `Account Management`
    - Create and manage doctor accounts.
- `Appointment Management`
    - Create schedule slots
    - Manage doctor appointment slots (Change status of appointment).
- `Access to Information`
    - View appointment history and details.
    - Access and manage doctor profiles.
    - View metadata

**2.2 Doctor**
- `Appointment Management`
    - View upcoming appointments.
    - Set appointment slots
    - Take appointments.
- `Patient Profile`
    - Access patient profiles and medical history
    - View uploaded diagnostic test reports of patients.
    - View previous prescriptions (if any).
- `Prescription Management`
    - Generate prescriptions for patients during and after consultations.
    - Send prescriptions to patients through email by using the system.
    - Attach additional medical notes and instructions to prescriptions.

**2.3 Patient**
- **Account Management**
    - Register a new account during the first visit.
    - Leverage features for password recovery and account security.
- **Appointment Booking**
    - Schedule appointments with available time slots.
    - Book appointments with specific doctors.
- **Medical Record Management**
    - Manage personal profile data.
    - Maintain medical history.
    - Upload diagnostic test reports.
- **Prescription Access**
    - Access and view prescriptions.
    - Receive prescriptions through the platform.
    - Additionally, prescriptions are emailed to the patient for easy access and
reference.
- **Payment and Confirmation**
    - Pay consultation fees when booking appointments.
    - Receive an email confirmation with an invoice after successful payment.
    - Appointments are confirmed only after payment.
    - If payment is not made within 30 minutes of booking, the booking will be
automatically canceled.
- **Reviews**
    - Provide reviews with ratings for consulting doctors.
    - Include a comment section for additional feedback.
    - View and manage previously submitted reviews.

### 3. System Features
- Real-time communication through WEB RTC.
- Secure user authentication and authorization.
- Seamless appointment scheduling and management.
- Comprehensive patient profiles and medical records.
- Seamless integration for patients to pay consultation fees securely.
- Automated email notifications for appointment confirmations, invoices, and
prescription delivery.
- Doctors can generate detailed prescriptions during and after consultations.
### 4. Single-Page Application (SSR)
- Landing Page: Provides information about the PH HealthCare system.
- Doctor Profile: Displays detailed information about doctors.
---

## 🍨🔥 Working Branch

## 1.Used Commands

- npm init

Prisma:

- [Next set up prisma](https://www.prisma.io/docs/getting-started/setup-prisma/start-from-scratch/relational-databases-typescript-prismaPostgres)

    - npm install prisma typescript ts-node @types/node --save-dev
    - npx tsc --init
    - npx prisma init ||npx prisma init --db --output ../generated/prisma
    - after creating schema then migrate the schema `npx prisma migrate dev` then auto prisma client will be installl
    - You may use prisma migrate reset to drop the development database.
All data will be lost.
        - ❯ `npx prisma migrate reset`
    - To open the table in prisma : npx prisma studio

Express:
    - npm install express -D
    - npm i --save-dev @types/express

    - npm install ts-node-dev -D

    - npm install cors
    - npm i --save-dev @types/cors


## 2. Step by Step:

####   `basic Skeleton mvc` 

Setup project , npm packages, **prisma** , database connection,
create user as admin (MVC) and **hash password**


####   🍟`hs-01/project-initiation-analysis`

- 5: First Setup the server:
- 6: Migration of User & Admin Models/Prisma Schema
    - Start the schema by creating user schema.
    - then migrate the schema `npx prisma migrate dev`
- 7: Implementation of User Routes, Controllers, and Services    

####   🍟` hs-02/user-admin`

After change any model run the migration command
    - `px prisma migrate dev` 

- 8: User & Admin Creation: Part 1
- 9: User & Admin Creation: Part 2
    - Here I have to first make the user and then at the same time I need to make this an admin.
    - thats wsy we need transaction . first data will hit users table and then admin table

####   🍟 `hs-03/password-hashing`
- 10: Implementation of Password Hashing
    - [bcrypt](https://www.npmjs.com/package/bcrypt) 
    - `npm i bcrypt`
    - `npm i --save-dev @types/bcrypt`
---
🍟++++++++++`hs-p1:` +++++++++++++
Implement **Searching**, **filtering** , **data-vaditaion** , **pagination**, **sorting**
in admin section

---

- 1: Response Formatting and Exception HandlingRes
    - `npm install http-status-codes` for avoid hardcoding
- 2: Retrieving All Admin Data from the Database
- 3: fImplementing **Search/Filter** Functionality Using searchTerm Query
- 4: Optimization of Search Code `(admin.services.ts)` file
- 5: Optimization of Search Code refactoring `(admin.services.ts)` file
- 6:Search on specific filed. and implementing filtering
- 7: Selecting Valid Data Fields Using the **pick Function**
    - Enhance the validity of the search . That means it match the exact serach key name
- 8: Applying Pagination to Results

       - **skip =(page-1)* limit** 
       - **perPageDataLimit = limit**
    - Suppose I have 10 data like : 1 2 3 4 5 6 7 88 99 11, and limit = 4
      - then page 1 will show = 1 2 3 4 || skip = (1-1)*4 =0*4 =0
      - then page 2 will show = 5 6 7 88 || skip =(2-2)*4 =1*4=4
      - then page 3 will show = 99 11
- 9: Creating Reusable Functions for Pagination and Sorting
- 10: Developing **Reusable Functions for Prisma Client**Constructor and Pagination Calculation


####   🍟++++++++++`hs-p2/admin-fuctionality` +++++++++++++

 fix metadata, response format, http status code, CRUD of admin, global error hadling(next())

- 1: Enhancing Response with **Metadata**
- 2: Fetching admin data by ID
    -start from service->controller->route
- 3: Updating admin data in the database by ID
- 4: Deleting admin data from the database
    - first delete from admin table using id as pkey
    - then delete from user table using email as fkey
    - Thats why we need transaction as we have dependency
- 5: Incorporating Soft Delete Functionality
- 6: Filtering Data Based on Status
- 7:  Formatting Response Using the sendResponse Function
- 8: Configuring Routes in a File and Employing HTTP Status Codes
    - http-status-codes added
- 9: Implementing Global Error Handler using **next function**
- 10: Managing Not Found Routes


####   🍟++++++++++`hs-p3/admin-token`

Request-validation, Global try-catch, middleware , login, token work

- 1: Reduce `Try-Catch Redundancy`
<!-- - 2: Implementing Request Validation Middleware: P-1 -->