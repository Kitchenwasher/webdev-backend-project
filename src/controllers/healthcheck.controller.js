import ApiResponse  from '../utils/Api-response.js';

const healthCheck = (req, res) => {
  res
    .status(200)
    .json(
      new ApiResponse(200,{message:"server is running"})
    )
}
export default healthCheck ;