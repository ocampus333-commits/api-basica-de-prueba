import express, { Request, Response} from "express";

const app = express();
const port = 3000;
//traductor de codigo
app.use(express.json());

//intefaz de como debe ser una tarea
interface tarea{
    id: number;
    titulo: string;
    completada: boolean;
}

//array de para las tareas
let tareas: tarea[] = [
  { id: 1, titulo: 'Aprender qué es una API', completada: true },
  { id: 2, titulo: 'Crear mi primer endpoint POST', completada: false }
];

//get de raiz para mostrar un mensaje
app.get("/", (req: Request, res: Response) => {
    res.json({
        mensaje: "Hola este es mi primera api",       
        autor: "ocampo",
        fecha: new Date().toDateString()
    });
});

//Funcion para mostrar tareas en el servidor
app.get("/tareas", (req:Request,  res: Response) => {
      res.json(tareas);
})

//funcion para agregar tareas al array del servidor
app.post("/tareas", (req:Request, res: Response) => {
    const { titulo } = req.body;
    
    if (!titulo || typeof titulo !== "string" || titulo.trim() === '') {
        res.status(400).json({
            error: 'el campo de titulo es obligatorio y tiene que ser un texto valido'
        });
        return;
    }
    const nuevaTarea: tarea = {
        id: tareas.length > 0 ? tareas[tareas.length - 1].id + 1 : 1,
        titulo: titulo.trim(),
        completada: false
    }
    tareas.push(nuevaTarea);
    res.status(201).json(nuevaTarea)
})  

//funcion para identificar una tarea por id y acceder a el exclusivamente
app.get("/tareas/:id", (req: Request, res: Response) => {
    const idBuscado = Number(req.params.id);
    const tareaEncontrada = tareas.find(t => t.id === idBuscado)
    if (!tareaEncontrada) {
    res.status(404).json({
      error: `No se encontró ninguna tarea con el id ${idBuscado}`
    });
    return;
     
  }
   res.json(tareaEncontrada);
})

//funcion para borrar una tarea
app.delete('/tareas/:id', (req: Request, res: Response) => {
    const idEliminar = Number(req.params.id);

    const existe = tareas.some(t => t.id === idEliminar);
    if (!existe){
        res.status(404).json({
            error: `No se puede eliminar: la tarea con id ${idEliminar} porque no existe`
        });
        return;
    }
    tareas = tareas.filter(t => t.id !== idEliminar);
    res.json({
        mensaje: `Tarea ${idEliminar} eliminada exitosamente`
    });
});

//funcion para mantener el servidor abierto
app.listen(port, () => {
    console.log(`escuchando servidor en http://localhost:${port}`)
})

