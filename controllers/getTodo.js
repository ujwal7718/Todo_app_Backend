const Todo = require("../models/Todo");

exports.getTodo = async(req,res)=>{
      
    try{
         //fetch all todo items from dtabase
         const todos = await Todo.find({});

          res.status(200).json(
            {
                success:true,
                data:todos,
                message:'Entry Todo data fetch Successfully'
            }
        );
    }
    catch(err){
             console.error(err);
            console.log(err);
            res.status(500).json({
                success:false,
                data:'internal server error',
                message:err.message,
            }
            );
    }
};

exports.getTodoById = async(req,res)=>{
    try{
        //extract todos by id
        const id = req.params.id;
        const todo = await Todo.findById(id)

        //data for given id is not found
        if(!todo){
            return res.status(404).json({
                success:false,
                message:"NO DATA FOUND",
            })
        }
        //data for given id found

        res.status(200).json({
            success:true,
            data:todo,
            message:`Todo ${id} data successfully fetched`,
        })
    }
    catch(err){
             console.error(err);
            console.log(err);
            res.status(500).json({
                success:false,
                data:'internal server error',
                message:err.message,
            }
            );
    }
};