import mongoose from 'mongoose';
import validator from 'validator';
import argon2 from 'argon2';
import jwt from 'jsonwebtoken';
import crypto from 'crypto';

const userSchema = new mongoose.Schema({
  avatar: {
    type: String,
    default: "https://wallpapers.com/images/file/cute-funny-cat-pictures-qxhcq8gb7pac7vna.jpg",
  },
  username: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true,
    index:true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true,
    // new and important thing i learned💦💦
    validate: {
      validator: (value) => validator.isEmail(value),
      message: (props) => `Invalid email: ${props.value}`,
    },
  },
  fullName: {
    type: String,
    trim: true,
    required: false,
  },
  password: {
    type: String,
    required: [true, 'Password is required'],
  },
  isEmailVerified: {
    type: Boolean,
    default: false,
  },
  refreshToken: {
    type: String,
  },
  forgotPasswordToken: {
    type: String,
  },
  forgotPasswordTokenExpiry: {
    type: Date,
  },
  emailVerificationToken: {
    type: String,
  },
  emailVerificationTokenExpiry: {
    type: Date,
  },
  
}, {
  timestamps: true,
});

//next is not used in new versions
// userSchema.pre("save", async function (next) {
//   if (!this.isModified("password")) return next()
//
//   this.password = await argon2.hash(this.password);
//   next();
// })

userSchema.pre("save", async function () {
  if (!this.isModified("password")) return
  this.password = await argon2.hash(this.password);
})

userSchema.methods.accessTokenGenerator = function () {
  return jwt.sign({
    _id: this._id,
    email: this.email,
    username: this.username,
  }, process.env.ACCESS_TOKEN_SECRET,
  {expiresIn: process.env.ACCESS_TOKEN_EXPIRY})
}

userSchema.methods.refreshTokenGenerator = function () {
  return jwt.sign(
    {
      _id:this._id,
    },process.env.REFRESH_TOKEN_SECRET,
    {expiresIn: process.env.REFRESH_TOKEN_EXPIRY}
  )
}

userSchema.methods.randomTokenGenerator = function () {
  const unhashedToken = crypto.randomBytes(32).toString('hex')
  const hashedToken = crypto.createHash('sha256').update(unhashedToken).digest('hex')
  const expiryTime = Date.now() + (20 * 60 * 1000)
  return { unhashedToken, hashedToken, expiryTime };
}

userSchema.methods.isPasswordCorrect = async function (password) {
  return await argon2.verify(this.password, password);
}


export default mongoose.model('User', userSchema);