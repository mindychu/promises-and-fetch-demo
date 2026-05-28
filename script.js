// this code is jQuery used to make the tabs on the page function - it is written for you and is just used for styling the page and making it easier to view the content
$( function() {
    $( ".tabs" ).tabs();
 });


// ---------------------------------------------------------
// Synchronous and Asynchronous Functions
// understanding the difference between synchronous and asynchronous functions is important for this module in the course. In 417, we worked with synchronous functions, that would complete their operations and then return some value. With Promises, we can allow a function to begin execution and return, but continue working in the background while other code is allowed to work, with the promise later completing its operation

// because asynchronous functions may return before an operation completes, they often return a Promise object, which represents the eventual completion of that asynchronous operation

// let's write a function that will create a Promise that will resolve after a five second delay, showing a loading spinner while it's waiting for us to handle the resoled status with the then() method. We'll call this on click of the button in the Promise Object section of the page

// TO DO
let promise = new Promise (function(resolve, reject){
	// the function is executed automatically when the promise is constructed
	document.getElementById("loader").classList.remove("hidden");
	// after 5 seconds, signal that the job is done with the result "done"
	setTimeout(() => resolve("done"), 5000);
	// reject the Promise and throw an error
	reject(new Error("This is a simulator error thrown by a rejected Promise"));
});
// then will run after the promise resolves
// TO DO
promise.then(function(){
	alert("This is inside of the then method");
	document.getElementById("loader").classList.add("hidden");
});
// catch will catch any errors thrown by the Promise
// TO DO
promise.catch(function(error){
	alert(error.message);
	console.error(error.message);
	document.getElementById("loader").classList.add("hidden");
});
// we can use a finally statement with e Promise, similar to that of a try-catch
// TO DO
promise.finally(function(){
	setTimeout(() => {alert("Inside of finally")}, 1000);
	setTimeout(() => {alert("Now we're done for real")}, 2000);
});




// ---------------------------------------------------------
// FETCH
// Similar to Ajax, Fetch can be used to send and receive HTTP requests. We'll use the same API your book used in its examples about Fetch, as it doesn't require that you get a key in order to use it. It's the random user API. It returns information for random users that you can use to mock users for a website with photos, names, email addresses, etc.

// we can start with the basic link used in the book, but we'll use one of the alternative syntax examples shown near the top of the Fetch section in your zyBook

// We'll make the call to the API, when the promise is returned, we'll parse the response body to JSON using the .json() method, then we can display that json to the page. We'll also include a catch for errors, which we'll log to the console/display on the page
let url = "https://randomuser.me/api/?results=6";
// TO DO
fetch(url)
	.then(function(response){
	console.log(response);
	return response.json();
})
	.then(function(json){
	let section = document.getElementById("users");
	let output = "";
	console.log(json);
	for(let user of json.results){
		output += `<section class="user"><img src="${user.picture.large}" alt = "${user.name.first}" ${user.name.last}"><h5>${user.name.first} ${user.name.last}</h5><a href="mailto:${user.email}">${user.email}</a>
		</section>`;
	}
	section.innterHTML = output;
})
.catch(function(error){
	let section = document.getElementById("users");
	section.innerHTML = "There was an error when calling the Random User API. Please check your endpoint and try again."
	console.error(error.message);
});