
{
const name = prompt('Please enter your name:')
const  language = prompt('Please enter your favorite programming language:')
if (name&&language) {console.log(` Hello ${name},${language} is a great choice! `);
} else {
  console.log('You did not provide the information.');
}
}