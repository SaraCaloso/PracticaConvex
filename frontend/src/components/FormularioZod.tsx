// src/components/FormularioZod.tsx
import React from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "convex/react";
import { api } from "../../../convex/_generated/api";

// 🔐 Validación con Zod
const FormSchema = z.object({
  nombre: z.string().min(3, "Mínimo 3 caracteres"),
  correo: z.string().email("Correo inválido"),
});

type FormularioData = z.infer<typeof FormSchema>;

const FormularioZod: React.FC = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormularioData>({
    resolver: zodResolver(FormSchema),
  });

  const guardarFormulario = useMutation(api.formularios.guardarFormulario);

  const onSubmit = async (data: FormularioData) => {
    try {
      await guardarFormulario(data);
      alert("Formulario guardado correctamente ✅");
      reset();
    } catch (error) {
      console.error("Error al guardar:", error);
      alert("❌ Error al guardar el formulario. Revisa la consola.");
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div>
        <label htmlFor="nombre">Nombre:</label>
        <input
          id="nombre"
          type="text"
          {...register("nombre")}
          className="border rounded p-2 w-full"
        />
        {errors.nombre && (
          <p className="text-red-500 text-sm">{errors.nombre.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="correo">Correo electrónico:</label>
        <input
          id="correo"
          type="email"
          {...register("correo")}
          className="border rounded p-2 w-full"
        />
        {errors.correo && (
          <p className="text-red-500 text-sm">{errors.correo.message}</p>
        )}
      </div>

      <button
        type="submit"
        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
      >
        Enviar
      </button>
    </form>
  );
};

export default FormularioZod;
