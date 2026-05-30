const csv = require('csvtojson');
const fs = require('fs');

csv()
  .fromFile('phu183.csv')
  .then((jsonObj) => {

    fs.writeFileSync(
      'data.json',
      JSON.stringify(jsonObj, null, 2)
    );

    console.log('JSON file created successfully');
  });