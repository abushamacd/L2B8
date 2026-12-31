# L2B8 Taskflow, Module 20 Finished

Level 2 Batch 8, Mission 4. **Module 20: sendResponse, Error Handling and First Relations** এর সব ভিডিও (20-1 থেকে 20-12) শেষে আমাদের Taskflow project যেমন হয়, ঠিক তেমন।

এই module এ Users API এর response এক ছাঁচে (`sendResponse`), অচেনা route এর 404, global error handler, `@/` path alias, আর `profiles` ও `todos` table এর schema যোগ হয়েছে। নতুন দুই table এখনো migrate করা হয়নি, সেটা Module 20.5 এ।

## API

| Method | URL              | কী করে            |
| ------ | ---------------- | ----------------- |
| GET    | `/`              | server চলছে কিনা   |
| POST   | `/api/users`     | নতুন user          |
| GET    | `/api/users`     | সব user           |
| GET    | `/api/users/:id` | একজন user         |
| PATCH  | `/api/users/:id` | user আংশিক update |
| DELETE | `/api/users/:id` | user মুছে ফেলা      |

## Database তৈরি (একবারই)

আপনার PostgreSQL-এ `taskflow` নামে একটা database লাগবে। pgAdmin-এর Query Tool বা `psql` এ চালান:

```sql
CREATE DATABASE taskflow;
```

Neon (free cloud database) ব্যবহার করলে সেখানে একটা project বানিয়ে connection string কপি করুন।

## `.env` ফাইল

`.env.example` কপি করে `.env` বানান, তারপর `DATABASE_URL` এ নিজের password আর database নাম বসান:

```env
DATABASE_URL=postgresql://postgres:আপনার_password@localhost:5432/taskflow
PORT=9000
```

`.env` কখনো GitHub-এ push করবেন না। `.gitignore` এটা আগেই আটকে রাখে।

## চালানোর ধাপ

```bash
bun install
cp .env.example .env        # Windows PowerShell-এ: Copy-Item .env.example .env
# .env খুলে DATABASE_URL ঠিক করুন
bun run db:migrate
bun run dev
```

## আগের ও পরের ধাপ

- শুরু: `L2B8-taskflow-module-19.5-finished` (Module 19.5 এর শেষ)
- পরে: Module 20.5 এ tags, migration, seed আর profile API

## Practice task

কাজ: [Module-20-Practice-Tasks.pdf](./Module-20-Practice-Tasks.pdf)। আগে নিজে চেষ্টা করুন, তারপর `L2B8-taskflow-module-20-task-finished` এর সাথে মিলিয়ে নিন।
