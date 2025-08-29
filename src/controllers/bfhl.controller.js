const processData = (req, res) => {
  try {
    const data = req.body?.data;

    if (!data) {
      return res.status(400).json({
        is_success: false,
        message: "data is required",
      });
    }

    if (!Array.isArray(data)) {
      return res.status(400).json({
        is_success: false,
        message: "data must be an array",
      });
    }

    let odd_numbers = [];
    let even_numbers = [];
    let alphabets = [];
    let special_characters = [];
    let sum = 0;
    let alphaStr = "";

    data.forEach((item) => {
      if (item === null || item === undefined || item === "") return;

      if (/^-?\d+$/.test(item)) {
        let num = parseInt(item, 10);
        if (num % 2 === 0) even_numbers.push(num.toString());
        else odd_numbers.push(num.toString());
        sum += num;
      } else if (/^[a-zA-Z]+$/.test(item)) {
        alphabets.push(item.toUpperCase());
        alphaStr += item;
      } else {
        special_characters.push(item);
      }
    });

    let concat_string = alphaStr
      .split("")
      .reverse()
      .map((ch, i) => (i % 2 === 0 ? ch.toUpperCase() : ch.toLowerCase()))
      .join("");

    return res.status(200).json({
      is_success: true,
      user_id: "subin_kumar_29032004",
      email: "isubinkr@gmail.com",
      roll_number: "22BIT0525",
      odd_numbers,
      even_numbers,
      alphabets,
      special_characters,
      sum: sum.toString(),
      concat_string,
    });
  } catch (err) {
    return res.status(500).json({
      is_success: false,
      message: err.message,
    });
  }
};

export { processData };
