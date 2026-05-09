import { db } from "../db";
import { links } from "../db/schema";
import { eq } from "drizzle-orm";

export async function getLinksForUser(userId: string) {
  return db.select().from(links).where(eq(links.user_id, userId));
}
