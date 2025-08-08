// convex/formularios.ts
import { mutation } from "./_generated/server";
import { v } from "convex/values";

export const guardarFormulario = mutation({
  args: {
    nombre: v.string(),
    correo: v.string(),
  },
  handler: async (ctx, args) => {
    await ctx.db.insert("formularios", {
      nombre: args.nombre,
      correo: args.correo,
    });
  },
});
