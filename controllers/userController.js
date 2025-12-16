const UserAccount = require("../models/useraccounts")
const bcrypt = require("bcrypt")
const User = require("../models/users")
module.exports = {
//     newform (req, res) {
//         res.render("new", {formData: {}, errors: {}})
//     },
//    async createUser(req, res){
//     try {
//         const user = await User.create(req.body);
//             res.json(user);
   
//     } catch (error) {
//         res.render("new", {
//             formData: req.body,
//             errors: error.errors || {}
//         });
//     }
// }
// ,
//    async getUser(req, res) {
//     try {
//         const users = await User.find(); 
//         res.render("table", { users });  
//     } catch (error) {
//         console.log(error);
//         res.status(500).json({ error: "failed to fetch users" });
//     }
// }
// ,

register(req, res){
    res.render("registration", {
        formData: {},
        errors: {}
    });
},

async registerUser(req, res) {
    try {
        const { username, password } = req.body;

        const hpass = await bcrypt.hash(password, 10);
        const newUser = new UserAccount({ username, password: hpass });

        await newUser.save();
        return res.json({ message: "User registered successfully" });

    } catch (error) {
        console.log(error);

     
        if (error.code === 11000 && error.keyPattern?.username) {
            return res.status(400).render("registration", {
                formData: req.body,
                errors: {
                    username: { message: "Username is already taken" }
                }
            });
        }


        return res.status(400).render("registration", {
            formData: req.body,
            errors: error.errors || { general: "Registration failed" }
        });
    }
}
,


     login(req, res){
        res.render("login")

    },
    async loginUser(req, res){
      try {
            const {username, password} = req.body;
            const user = await UserAccount.findOne({username})

            if(user && await bcrypt.compare(password, user.password)){
                req.session.userId = user._id;
                req.session.username = user.username;
                return res.redirect("/users/home");

            }else{
                return res.status(401).json({message:"credentails"})
            }
          
        } catch (error) {
            console.log(error)
            res.status(500).json({error:"failed to login"})
            
        }
    },
    logout(req, res){
        req.session.destroy(()=>{
            res.redirect("/users/login")
        })
    },
    homepage(req, res){
        res.render("home", {username: req.session.username})
    }
}