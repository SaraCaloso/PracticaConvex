import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  users: defineTable({
    nombre: v.string(),
    correo: v.string(),
    createdAt: v.number(),
  }).index("by_correo", ["correo"]), 

  formularios: defineTable({
    nombre: v.string(),
    correo: v.string(),
  }),
});
