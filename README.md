# Rock, Paper, Scissors (The Odin Project)

This is a simple website that allows you to play Rock, Paper, Scissors with the computer. I built it as a part of The Odin Project. The project requirements are a little bit different in the course, but I wanted to build something a little bit interesting with basic DOM manipulation.

# How to run it

Just download and run it locally.

# How it works

The game listens for player's selection in a dropdown. When the player picks an option, the computer randomly picks from one of three choices. 
The winConditions object maps each choices with their counterparts (pairs where the first one beats the other one). Checking who wins is done in just one lookup.
The result of the round and overall scores are appended to the page.
Then the player can choose another option from the dropdown and the same sequence is repeated.

# What I learned
I learned a ton of stuff:
* listeners
* accessing HTML elements
* creating HTML elements
* appending HTML elements
* usage of Math.floor(Math.random() * n) to generate random numbers (I wish vanilla JS had something like randint in Python)

# Things to improve in the future
* Actual UI