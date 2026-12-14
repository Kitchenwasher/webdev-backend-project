import User  from "../models/user.model.js";
import  ApiResponse  from "../utils/Api-response.js";
import  ApiError  from "../utils/Api-Error.js";
import { emailVerificationMail } from "../utils/mailSender.js";

const generateAccessAndRefreshToken = async (userId) => {
  try {
    const user = await User.findById(userId);
    const accessToken = user.accessTokenGenerator();
    const refreshToken = user.refreshTokenGenerator();
    user.refreshToken = refreshToken;
    await user.save({ validateBeforeSave: false });
    return { accessToken, refreshToken };
  } catch (error) {
    console.error(error);
    throw new ApiError(
      500,
      "Something went wrong while generating access and refresh token",
    );
  }
}

const registerUser = async (req, res) => {
  const {username , email , password ,role} = req.body
  
  const existingUser = await User.findOne({ $or: [{ username }, { email }] });
  
  if (existingUser) {
    throw new ApiError(409,"User Already Exists")
  }

  const user = await User.create({
    email,
    password,
    username,
    isEmailVerified: false,
  })

  await generateAccessAndRefreshToken(user._id);
  await emailVerificationMail(user._id,`${req.protocol}://${req.get("host")}`);

  const userRes = await User.findById(user._id).select(
    "-password -forgotPasswordToken -forgotPasswordTokenExpiry -emailVerificationToken -emailVerificationTokenExpiry -refreshToken "
  );

  if(!userRes) {
    throw new ApiError(500, "Something went wrong while registering the user");
  }

  return res
    .status(201)
    .json(
      new ApiResponse(200,{createdUser: userRes},"User Registered Successfully")
    )
};

export { registerUser };