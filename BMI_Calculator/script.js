  const form = document.querySelector('form');

  form.addEventListener('submit', function(e){
    e.preventDefault();

     const height = parseInt(document.querySelector('#height').value);
     const weight = parseInt(document.querySelector('#weight').value);

     const result = document.querySelector('#result');

     if(weight === ' ' || weight<0 || isNaN(weight) || weight>650){
     result.innerHTML = `Enter a valid Weight, not ${weight}`;
      return;
   }

  if(height === ' ' || height<0 || isNaN(height) || height>275){
    result.innerHTML = `Enter a valid Height, not ${height}`;
      return;
  }

    const bmi = (weight / ((height / 100) ** 2)).toFixed(2);
    result.innerHTML = ` Your BMI is ${bmi}`;

  });
