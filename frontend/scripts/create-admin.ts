
import mongoose from "mongoose";
import argon2 from "argon2";
import { configDotenv } from "dotenv";
import { connectDB } from "../src/db/mongodb";
import Admins from "#/models/admin.model"; 
type BootstrapAccount = {
  name: string;
  username: string;
  password: string;
  role: "admin" | "semi_admin";
};
configDotenv();
async function createPrivilegedAccounts() {
  const accounts: BootstrapAccount[] = [
    {
      name: process.env.BOOTSTRAP_ADMIN_NAME?.trim() ?? "",
      username: process.env.BOOTSTRAP_ADMIN_USERNAME?.trim().toLowerCase() ?? "",
      password: process.env.BOOTSTRAP_ADMIN_PASSWORD ?? "",
      role: "admin",
    },
    {
      name: process.env.BOOTSTRAP_SEMI_ADMIN_NAME?.trim() ?? "",
      username:
        process.env.BOOTSTRAP_SEMI_ADMIN_USERNAME?.trim().toLowerCase() ?? "",
      password: process.env.BOOTSTRAP_SEMI_ADMIN_PASSWORD ?? "",
      role: "semi_admin",
    },
  ];

  for (const account of accounts) {
    if (!account.name || !account.username || !account.password) {
      throw new Error(`Missing credentials for ${account.role}`);
    }

    if (account.password.length < 12) {
      throw new Error(`Password for ${account.role} must be at least 12 characters`);
    }
  }

  if (accounts[0].username === accounts[1].username) {
    throw new Error("Admin and semi-admin usernames must be different.");
  }

  await connectDB();

  const existingPrivilegedAccount = await Admins.findOne({
    role: { $in: ["admin", "semi_admin"] },
  }).select("_id role");

  if (existingPrivilegedAccount) {
    throw new Error(
      "A privileged account already exists. Provisioning stopped.",
    );
  }

  const existingUsernames = await Admins.find({
    username: { $in: accounts.map((account) => account.username) },
  }).select("username");

  if (existingUsernames.length > 0) {
    throw new Error(
      `Username already in use: ${existingUsernames
        .map((user) => user.username)
        .join(", ")}`,
    );
  }

  const documents = await Promise.all(
    accounts.map(async (account) => ({
      name: account.name,
      username: account.username,
      password: await argon2.hash(account.password, {
        type: argon2.argon2id,
      }),
      role: account.role,
      status: "active" as const,
      presence: "offline" as const,
    })),
  );

  await Admins.insertMany(documents, { ordered: true });

  console.log("Admin and semi-admin accounts created successfully.");
}

createPrivilegedAccounts()
  .catch((error: unknown) => {
    console.error(
      error instanceof Error ? error.message : "Provisioning failed.",
    );
    process.exitCode = 1;
  })
  .finally(async () => {
    await mongoose.disconnect();
  });
