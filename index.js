mongoose = require('mongoose');

//app = express();
const MONGO_URI = 'mongodb://localhost:27017/Week8';
mongoose.connect(MONGO_URI, {useUnifiedTopology: true,useNewUrlParser: true})
; const db = mongoose.connection;
db.on('error', function(err)
{console.log("Error occured during connection"+err)
}
);
db.once('connected', function() {
console.log(`Connected to ${MONGO_URI}`);
});

// creating the scheme
const PersonScheme = new mongoose.Schema({ name: {
type: String, required: true
},
age: Number, Gender:String, Salary:Number
});

// creating model named as modelname with collection named as personCollection
const person_doc = mongoose.model('modelname', PersonScheme,'personCollection');

// creating a single document
const doc1 = new person_doc({ name: 'Raaj', age: 30, Gender: "Male", Salary: 5000 });

// adding one document in the collection
doc1
 .save()
 .then((doc1) => {
 console.log("New Article Has been Added Into Your DataBase.",doc1);
 })
.catch((err) => {
 console.error(err);
 }); 


 // Add multiple person 
 const manypersons = [
  { name: 'Simon', age: 42, Gender:"Male", Salary:3456 },
  { name: 'Neesha', age: 23, Gender:"Female", Salary:1000 },
  { name: 'Mary', age: 27, Gender:"Female", Salary:5402 },
  { name: 'Mike', age: 40, Gender:"Male", Salary:4519 }
];

person_doc.insertMany(manypersons)
  .then(function() {
    console.log("Data inserted"); // Success
  })
  .catch(function(error) {
    console.log(error); // Failure
  });


    // finding all the document in  the collection
  person_doc.find({ Salary: { $gt: 4000 } })
  .sort({ Salary: 1 })          // Sort ascending by Salary
  .select("name Salary age")    // Only select name, Salary, and age
  .limit(10)                    // Limit to 10 records
  .exec()
  .then(docs => {
    console.log("Filtered documents (Salary > 4000):");
    docs.forEach(doc => {
      console.log(`Name: ${doc.name}, Age: ${doc.age}, Salary: ${doc.Salary}`);
    });
  })
  .catch(err => console.error(err));

 // command with filtering criteria 
 var givenage = 25;
person_doc.find({ Gender: "Female", age: { $gt: givenage } }) // fix age filter
// find all users
.sort({ Salary: 1 })          // sort ascending by Salary
// sort ascending by firstName
.select('name Salary age')    // Name and salary only
.limit(10)                    // limit to 10 items
.exec()                       // execute the query
.then(docs => {
    console.log("showing age greater than", givenage);
    docs.forEach(function (Doc) {
        console.log(Doc.age, Doc.name); // fix property access
    });
})
.catch(err => {
    console.error(err);
});

//counting all documents
person_doc.countDocuments()
  .exec()
  .then(count => {
    console.log("Total documents count:", count);
  })
  .catch(err => {
    console.error(err);
  });

  // deleting documents 
  person_doc.deleteMany({ age: { $gte: 25 } })
.exec()
.then(docs=>{
    console.log('deleted documents are:',docs);
}).catch(function(error){
    console.log(error);
});

// updating documents 
person_doc.updateMany({ Gender: "Female" },{Salay:5555})
.exec()
.then(docs=>{
    console.log("update")
    console.log(docs); // Success
}).catch(function(error){
    console.log(error); // Failure
});