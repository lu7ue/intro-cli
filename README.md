# Create NPX Business Card

Open a terminal and type `npx luyue` to see my business card.

<div align='center'>
  <img src="demo.gif" width="500"></img>
</div>

<br>

I learned the idea from the article [Write a Simple npx Business Card](https://studioelsa.se/blog/open-source-oss-npx-business-card/), then made some changes on top of it. 

I will share how I accomplished this in detailed instructions below, I hope it will help you build your own CLI project. If you would like to leave a star, thank you!

Feel free to experiment, style it your way, and share it with others. Enjoy!


---

## Before You Start

Your computer must have `Node.js` installed.  

Check it with:
```bash
node -v  
npm -v  
```
If both show version numbers, you are ready!

## Tutorial

### Create a New Project Folder

Make an empty folder anywhere you like. Inside this folder, run:
```bash
npm init -y  
```
This creates a basic Node project automatically. It generates a `package.json` file, which keeps project info and settings.

You may find this from your `package.json`:
```json
"name": "luyue",
```
and
``` json
"bin": {  
  "luyue": "cli.js"  
}
```
The npm package name decides what users type after `npx`, so if you want `npx luyue`, your package must be named `luyue`.  
The `bin` field decides the command created on a user’s machine after the package is installed (for example, the command `luyue`).  
These are two different names, and npx only looks at the package name, not the bin command.  


### Install Dependencies

We need two packages:
```bash
npm install boxen@5.1.2  
npm install chalk@4  
```
These versions work with CommonJS and let us use `require()` without errors.

### Create files

1. Create the file: `lib/data.js`. This file will store your personal information. You can follow the structure of my data file or create your own.
2. Create `index.js`. This file reads your info and returns your final card string. You can follow my `index.js` or read the official docs for [boxen](https://www.npmjs.com/package/boxen) and [chalk](https://www.npmjs.com/package/chalk) if you want to customize the style.
3. Create `cli.js`. This file will run when someone types `npx your_name`.   
  At the top of `cli.js`, add: `#!/usr/bin/env node`. This tells the system to run the file with Node.  
  Then add:
    ```javascript
    const { buildCard } = require('./index')  // loads your function from index.js
    console.log(buildCard())  // prints the card
    ```
4. On macOS or Linux, you also need to run: `chmod +x cli.js`. This makes the file executable (Windows users do not need this).

### Test Locally

1. Run: `node cli.js`. You should see your card in the terminal.
2. Optional: When you run `npm link`, npm registers your package as a global command on your system.    
  But, this is only for local testing and is not required for publishing.
    ```bash
    npm link  
    luyue  
    ```

### Publish to NPM

First, go to [npmjs.com](https://www.npmjs.com/) and create an account. Then log in from the terminal: `npm login`.  

Now publish your package (first time only): `npm publish --access public`. 

Before publishing your package, you may want to check whether the package name is already taken:
```bash
npm view package-name
```
If the package does not exist, npm will return a 404 error message.

If you want to update your package later after publishing, don't forget to increase the version number in `package.json` (for example 1.0.0 to 1.0.1)， then run `npm publish` to update your changes.

After you published your package, you may want to check the published version list:
```bash 
npm view your_package_name versions
```
