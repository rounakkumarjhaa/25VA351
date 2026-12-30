const EventEmitter = require('events');

// ==================================================
// Part 1: Custom EventEmitter triggering "greet" & "exit"
// ==================================================
console.log('--- Part 1: Custom EventEmitter ---');

class CustomEmitter extends EventEmitter {}
const myEmitter = new CustomEmitter();

myEmitter.on('greet', (name) => {
    console.log(`Hello, ${name}! Welcome to Node.js`);
});

myEmitter.on('exit', () => {
    console.log('Application Closed.');
});

myEmitter.emit('greet', 'Varun');
myEmitter.emit('exit');

// ==================================================
// Part 2: Simulate DOM-like Event Handling in Node.js
// ==================================================
console.log('\n--- Part 2: Simulated DOM-like Events ---');

class MockElement extends EventEmitter {
    constructor(tagName, id) {
        super();
        this.tagName = tagName;
        this.id = id;
    }

    trigger(eventName, detail = {}) {
        const event = {
            type: eventName,
            target: { tagName: this.tagName, id: this.id },
            timestamp: new Date().toISOString(),
            ...detail
        };
        this.emit(eventName, event);
    }
}

const submitButton = new MockElement('button', 'submit-btn');
const nameInput = new MockElement('input', 'name-field');

nameInput.on('input', (e) => {
    console.log(`[${e.target.id}] ${e.type}: value="${e.value}"`);
});

submitButton.once('click', (e) => {
    console.log(`[${e.target.id}] ${e.type} (once): Form submission initiated`);
});

submitButton.on('click', (e) => {
    console.log(`[${e.target.id}] ${e.type}: Button clicked at ${e.timestamp}`);
});

submitButton.on('mouseover', (e) => {
    console.log(`[${e.target.id}] ${e.type}: Mouse hovered over <${e.target.tagName}>`);
});

nameInput.trigger('input', { value: 'Rounak' });
submitButton.trigger('mouseover');
submitButton.trigger('click');
submitButton.trigger('click'); // "once" listener will not run a second time

// ==================================================
// Part 3: Visualize the Event Loop
// (process.nextTick, Promise microtask, setTimeout, setImmediate)
// ==================================================
console.log('\n--- Part 3: Event Loop Visualization ---');

console.log('1. [Sync] Start');

setTimeout(() => {
    console.log('[Timer Phase] setTimeout (0ms)');
}, 0);

setImmediate(() => {
    console.log('[Check Phase] setImmediate');
});

Promise.resolve().then(() => {
    console.log('4. [Microtask] Promise.then');
});

process.nextTick(() => {
    console.log('3. [Microtask] process.nextTick');
});

console.log('2. [Sync] End');
