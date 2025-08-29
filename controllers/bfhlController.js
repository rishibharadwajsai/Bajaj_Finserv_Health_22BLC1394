
const USER_INFO = {
  full_name: "john_doe",
  dob: "17091999",
  email: "john@xyz.com",
  roll_number: "ABCD123"
};

const processData = (req, res) => {
  try {
    const { data } = req.body;

    if (!data || !Array.isArray(data)) {
      return res.status(400).json({
        is_success: false,
        message: "Invalid input. 'data' must be an array."
      });
    }

    const oddNumbers = [];
    const evenNumbers = [];
    const alphabets = [];
    const specialCharacters = [];
    
    data.forEach(item => {
      const stringItem = String(item);
      
      if (/^\d+$/.test(stringItem)) {
        const num = parseInt(stringItem);
        if (num % 2 === 0) {
          evenNumbers.push(stringItem);
        } else {
          oddNumbers.push(stringItem);
        }
      } 
      else if (/^[a-zA-Z]+$/.test(stringItem)) {
        alphabets.push(stringItem.toUpperCase());
      } 
      else {
        const specialChars = stringItem.match(/[^a-zA-Z0-9]/g);
        if (specialChars) {
          specialCharacters.push(...specialChars);
        }
      }
    });

    const sum = [...oddNumbers, ...evenNumbers].reduce((acc, curr) => acc + parseInt(curr), 0).toString();

    let concatString = '';
    if (alphabets.length > 0) {
      const allAlphabets = alphabets.join('');
      
      const reversedString = allAlphabets.split('').reverse().join('');
      
      concatString = reversedString.split('').map((char, index) => 
        index % 2 === 0 ? char.toUpperCase() : char.toLowerCase()
      ).join('');
    }

    const user_id = `${USER_INFO.full_name}_${USER_INFO.dob}`;

    return res.status(200).json({
      is_success: true,
      user_id: user_id,
      email: USER_INFO.email,
      roll_number: USER_INFO.roll_number,
      odd_numbers: oddNumbers,
      even_numbers: evenNumbers,
      alphabets: alphabets,
      special_characters: specialCharacters,
      sum: sum,
      concat_string: concatString
    });
  } catch (error) {
    console.error('Error processing request:', error);
    return res.status(500).json({
      is_success: false,
      message: "Internal server error"
    });
  }
};

module.exports = {
  processData
};
