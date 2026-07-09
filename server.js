const fs = require('node:fs');
const express = require('express');
const app = express();
const port = 3000;


app.use(express.json())



app.get("/notes", (req,res) => {

    try{
        const rawText = fs.readFileSync('notes.json','utf-8');
        const notes = JSON.parse(rawText)

        res.status(200).json(notes);
    }

    catch(err){
        res.status(500).json({error: "Failed to read notes"})
    }
  
})

app.get("/notes/find", (req,res) => {
    const rawText = fs.readFileSync('notes.json','utf-8');
    const notes = JSON.parse(rawText) 
    const note = notes.find(n => n.id === Number(req.query.id));
    if(!note){

    return res.status(404).json({
        message:"Note not found"
    })

}

res.status(200).json(note)

})

app.post("/notes/create", (req,res) => {
      if(!req.body.title || !req.body.content){

    return res.status(400).json({

        message:"Title and content are required."

    });

    }

    const rawText = fs.readFileSync('notes.json', 'utf-8');
    const notes = JSON.parse(rawText);
    
    const newNote = {
        id: notes.length + 1,
        title: req.body.title,
        content: req.body.content
    };
    notes.push(newNote);
    fs.writeFileSync('notes.json', JSON.stringify(notes));
    res.status(201).json(newNote)
  

    })

app.put("/notes/:id", (req, res) => {

    const rawText = fs.readFileSync('notes.json', 'utf-8');
    const notes = JSON.parse(rawText);


    const note = notes.find(n => n.id === Number(req.params.id));
    if(!note){

    return res.status(404).json({

        message:"Note not found"

    });

    }

    if(!req.body.title || !req.body.content){

    return res.status(400).json({

        message:"Invalid data"

    });

}
    note.title = req.body.title;
    note.content = req.body.content;

    fs.writeFileSync('notes.json', JSON.stringify(notes));

    res.status(200).json(note);
});


app.delete("/notes/:id", (req, res) => {
    const rawText = fs.readFileSync('notes.json', 'utf-8');
    let notes = JSON.parse(rawText);

    const note = notes.find(
    n => n.id === Number(req.params.id)
    )

    if(!note){

    return res.status(404).json({

        message:"Note not found"

    });

    }
    notes = notes.filter(n => n.id !== Number(req.params.id));

    fs.writeFileSync('notes.json', JSON.stringify(notes));

    res.status(200).json({ message: "note deleted" });
});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});



