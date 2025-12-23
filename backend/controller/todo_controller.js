import Todo from "../model/todo_model.js";

export const createTodo =async (req, res) => {
  const todo = new Todo({
    // receiving text from user
    text: req.body.text,
    completed: req.body.completed,
    user: req.user._id, //associate todo with loggedin user
  });

  // adding those entries in database
  try {
    const newTodo = await todo.save();
    res.status(201).json({ message: "Todo created succefully", newTodo });
  } catch (error) {
    console.log(error);
    res.status(400).json({ message: "Error Occured" });
  }
};

// printing data on get request
export const getTodos = async (req,res) =>{
    try{
        const todos = await Todo.find({user: req.user._id}); // fetch todos for only looged usser
        res.status(201).json({message: "Todo Fetched Successfully",todos});
    }catch(error){
        console.log(error);
        res.status(400).json({"message": "Error Occuring in todo fetching"});
    }
}

//updating todos
export const updateTodo = async(req, res)=>{
    try {
        //findind to which is to be updated by id and updating it and giving new text
        const todo = await Todo.findByIdAndUpdate(req.params.id, req.body,{
            new: true,
        })
         res.status(201).json({message: "Todo updated Successfully",todo});
        
    } catch (error) {
        console.log(error);
        res.status(400).json({message: "Error occured while updating todo..."});
    }
}

export const deleteTodo = async (req, res) =>{
    try {

        const todo = await Todo.findOneAndDelete(req.params.id)
        if(!todo){
            return res.status(404).json({message: "Todo not found"})
        }
        res.status(201).json({message: "Todo deleted Successfully"});
        
    } catch (error) {
         console.log(error);
        res.status(400).json({message: "Error occured while deleting todo..."});
    }
}
