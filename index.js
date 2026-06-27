const getDestination = (message) => {
  var destination = "'New York'";
  let DaysNeeded = 10;

  const DestinationChange = true;

  const UpdatedDestination = DestinationChange ? "Updated" : "Not Updated";

  if (DestinationChange) {
    destination = "USA";
  }
  console.log(
    `${message}, Destination is set to : ${destination} (${UpdatedDestination}), Days Needed : ${DaysNeeded}`,
  );
};

getDestination("Welcome");

// Rest Operator

const sum = (...numbers) => {
  console.log("Performing Addition of ", numbers);
};

sum(1, 2, 3);
sum(1, 2, 3, 4, 5);

function CreateTeam(teamName, Caption, ...members) {
  return {
    name: teamName,
    Caption: Caption,
    member: members,
  };
}

const team = CreateTeam(
  "abc",
  "def",
  "ghi",
  "jkl",
  "mno",
  "pqrst",
  "uvw",
  "xyz",
);

console.log(team);

const colors = ["red", "green", "blue", "yellow", "purple"];

const [primarycolor, secondarycolor, ...othercolors] = colors;

console.log("Primary :", primarycolor);
console.log("Secondary :", secondarycolor);
console.log("other :", othercolors);

//SPREAD Array

//Expending Array

const number = [1, 2, 3];
console.log(...number);

//combine two array
const fruit = ["apple", "mango"];
const vegitable = ["Carrot", "Onion"];

const comb = [...fruit, ...vegitable];
console.log(comb);

//Copying Array

const copyArray = [...number];

console.log(copyArray);

//copying objects
const person = { name: "Alex", age: 30 };
console.log(person);

const copyPerson = { ...person };
console.log(copyPerson);

//Merging objects

const details = { job: "developer", city: "Delhi" };
const fullDetails = { ...person, ...details };
console.log(fullDetails);

//adding prop while copying
const personCopyAndAddNewProp = { ...fullDetails, age: 31, hobby: "Reading" };

console.log(personCopyAndAddNewProp);
