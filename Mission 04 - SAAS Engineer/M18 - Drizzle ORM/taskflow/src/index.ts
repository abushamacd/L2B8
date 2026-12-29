import { db } from "./db";

export const bootstrap = async () => {
	try {
		const result = await db.execute<{ now: Date }>("Select now()");
		console.log("Database connection successfully!");
		console.log(result.rows);
	} catch (error) {
		console.log("Database connection failed", error);
		process.exit;
	} finally {
		await db.$client.end();
	}
};

bootstrap();
