import { generateRefreshToken, generatetoken } from "../GenerateToken/token.js";
import Session from "../Model/Session.js";
import User from "../Model/User.js";
import bcrypt from "bcrypt";
const isProduction = process.env.NODE_ENV === "production";
export const registeruser=async(req,res)=>{
    try{
       const {name,email,password}=req.body;
       const useremailcheck=await User.findOne({email});
       if(useremailcheck)
          {
            return res.status(409).json({
               message:"User already registered with this email",
            });
          }
    
       // Hash  Password
       const hashedPassword=await bcrypt.hash(password,10);
       //  Storing Data Into The Database 
        const user=await User.create({
          name,email,password:hashedPassword,
        });  
          return res.status(201).json({
             message:"User registered successfully",user:{
                id: user._id,
                name: user.name,
                email: user.email,    
             }
          })
       }catch (error) {
        console.error(error);
        return res.status(500).json({
          message: "Registration failed",
          error: error.message,
        });
      }
}

export const loginuser=async(req,res)=>{
    try{
          const {email,password}=req.body;
          // Find User By Email
          const user=await User.findOne({email});
          if(!user){
             return res.status(404).json({
                message: "invalid credentials",
             })
          }

          // Compare hashed password
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
          return res.status(401).json({
            message: "Invalid credentials",
          });
        }
      //  Access Token
        const accesstoken=generatetoken(user);
        //  Refresh Token
        const refreshtoken=generateRefreshToken();       
              //  Save refresh token in the database.
              await Session.create({
                userId:user._id,
                refreshToken:refreshtoken,
                expiresAt:new Date(Date.now()+7*24*60*60*1000)
              })
       
  // Set cookies
  res.cookie("accessToken", accesstoken, {
    httpOnly: true,
  secure: isProduction,
  sameSite: isProduction ? "none" : "lax",
    maxAge: 15 * 60 * 1000
  });

        // Store it in the cookie 
        res.cookie("refreshtoken",refreshtoken,{
         httpOnly:true,
  secure: isProduction,
  sameSite: isProduction ? "none" : "lax",
        })
       // 3️⃣ Success
        return res.status(200).json({
          message: "Login successful",
          user:{
            name: user.name,
            email: user.email,
          }
         });
       }
catch (error) {
  console.error("Login Error:", error); // server logs only

  return res.status(500).json({
    message: "Something went wrong. Please try again."
  });
}
}

export const logout = async (req, res) => {
  try {
    const refreshToken = req.cookies.refreshtoken;
     console.log(refreshToken);
    if (refreshToken) {
      await Session.deleteOne({ refreshToken });
    }

    res.clearCookie("accessToken", {
      httpOnly: true,
      secure: isProduction,
      sameSite: isProduction ? "none" : "lax",
      maxAge: 0
    });

    res.clearCookie("refreshtoken", {
      httpOnly: true,
  secure: isProduction,
  sameSite: isProduction ? "none" : "lax",
      maxAge: 0
    });

    return res.status(200).json({
      message: "Logout successful"
    });

  } catch (error) {
    console.error("Logout error:", error);
    return res.status(500).json({
      message: "Logout failed"
    });
  }
};

export const getMe=async(req,res)=>{
   const user=await User.findById(req.user.id).select("-password");
   return res.status(200).json({
    user
   });
};

export const updateProfile = async (req, res) => {
  try {
    const userId = req.user.id;
    const { name, email, address } = req.body;

    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    // Update fields if they are provided
    if (name) user.name = name;
    if (email) user.email = email;
    if (address) {
      user.address = {
        fullName: address.fullName || address.name,
        phone: address.phone,
        street: address.street,
        city: address.city,
        pincode: address.pincode,
      };
    }

    const updatedUser = await user.save();
    const userResponse = await User.findById(userId).select("-password");

    res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      user: userResponse,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};