<script>
  import { invalidate, refreshAll } from "$app/navigation";
  let { data } = $props();
  let guardada = $state(null);
  let ocupado = $state(false);
  let aviso = $state(
    "Primero cambia la cookie. Después elige qué datos actualizar.",
  );

  async function ejecutar(operacion) {
    ocupado = true;
    try {
      if (operacion === "guardar") {
        const respuesta = await fetch("/avanzado/api/revision", {
          method: "POST",
        });
        if (!respuesta.ok) throw new Error("No se pudo guardar.");
        guardada = (await respuesta.json()).revision;
        aviso =
          "Cookie guardada. La vista mantiene su lectura anterior hasta invalidarla.";
      } else if (operacion === "invalidar") {
        await invalidate("taller:datos");
        aviso = "Se volvió a ejecutar el load que depende de taller:datos.";
      } else {
        await refreshAll();
        aviso =
          "refreshAll volvió a cargar los datos activos, incluidos servidor y layout.";
      }
    } catch {
      aviso = "La operación no se completó. Intenta de nuevo.";
    } finally {
      ocupado = false;
    }
  }
</script>

<h1>Actualizar solo lo necesario</h1>
<p>{data.equipo} · dato recibido con parent().</p>
<div class="dato">
  <strong>Revisión que muestra load</strong><span data-revision>
    {data.lectura.revision}
  </span>
</div>
<div class="dato">
  <strong>Última revisión guardada en tu cookie</strong>{guardada ??
    "Todavía no has guardado una revisión aquí."}
</div>
<div class="dato">
  <strong>ID de la lectura universal</strong><span data-lectura>
    {data.lectura.lectura}
  </span>
</div>
<div class="dato">
  <strong>ID del load de servidor</strong><span data-servidor>
    {data.servidorId}
  </span>
</div>
<div class="dato">
  <strong>ID del layout padre</strong><span data-layout>{data.layoutId}</span>
</div>
<p>La última ejecución del load universal fue en el {data.ejecutadoEn}.</p>
<div class="acciones">
  <button onclick={() => ejecutar("guardar")} disabled={ocupado}>
    Guardar siguiente revisión
  </button>
  <button onclick={() => ejecutar("invalidar")} disabled={ocupado}>
    Invalidar taller:datos
  </button>
  <button onclick={() => ejecutar("todo")} disabled={ocupado}>
    Actualizar todo
  </button>
</div>
<p role="status">{aviso}</p>
