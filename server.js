const validateNote = require("./middlewares/validation");
const express = require('express');
const pool=require('./config/db');
const app = express();
const port = 3000;


app.use(express.json())



app.get("/notes", async (req,res) => {

    try{
      const result = await pool.query("SELECT * FROM notes");
      res.status(200).json(result.rows);
    }

    catch(err){
        res.status(500).json({message: "Server error"})
    }
  
})

app.get("/notes/:id", async (req,res)=>{

    try{

        const result = await pool.query(
            "SELECT * FROM notes WHERE id=$1",
            [req.params.id]
        );


        if(result.rows.length === 0){

            return res.status(404).json({
                message:"Note not found"
            });

        }


        res.status(200).json(result.rows[0]);


    }catch(err){

        res.status(500).json({
            message:"Server Error"
        });

    }

});

app.post("/notes", validateNote, async(req,res)=>{

    try{

        const {title, content} = req.body;x

        const result = await pool.query(

            "INSERT INTO notes(title,content) VALUES($1,$2) RETURNING *",

            [title,content]


        );


        res.status(201).json(result.rows[0]);


    }catch(err){

        res.status(500).json({
            message:"Server Error"
        });

    }


});

app.put("/notes/:id", validateNote, async(req,res)=>{

    try{

        const {title,content}=req.body;

        const result = await pool.query(

            `UPDATE notes
             SET title=$1,
                 content=$2
             WHERE id=$3
             RETURNING *`,

             [title,content,req.params.id]

        );


        if(result.rows.length === 0){

            return res.status(404).json({
                message:"Note not found"
            });

        }


        res.status(200).json(result.rows[0]);


    }catch(err){

        res.status(500).json({
            message:"Server Error"
        });

    }


});

app.delete("/notes/:id", async(req,res)=>{


    try{


        const result = await pool.query(

            "DELETE FROM notes WHERE id=$1 RETURNING *",

            [req.params.id]

        );


        if(result.rows.length===0){

            return res.status(404).json({
                message:"Note not found"
            });

        }


        res.status(200).json({
            message:"Note deleted"
        });
 


    }catch(err){


        res.status(500).json({
            message:"Server Error"
        });


    }


});

app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});



