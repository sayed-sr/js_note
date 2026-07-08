// ---------------- Mouse Events ----------------
const clickBtn = document.getElementById('clickBtn');
clickBtn.addEventListener('click', () => alert('Button clicked!'));
clickBtn.addEventListener('dblclick', () => alert('Button double clicked!'));
clickBtn.addEventListener('mousedown', () => console.log('Mouse down'));
clickBtn.addEventListener('mouseup', () => console.log('Mouse up'));

const mouseDiv = document.getElementById('mouseDiv');
mouseDiv.addEventListener('mousemove', () => console.log('Mouse moving inside div'));
mouseDiv.addEventListener('mouseenter', () => mouseDiv.style.backgroundColor = 'yellow');
mouseDiv.addEventListener('mouseleave', () => mouseDiv.style.backgroundColor = 'lightblue');
mouseDiv.addEventListener('mouseover', () => console.log('Mouse over div'));
mouseDiv.addEventListener('mouseout', () => console.log('Mouse out of div'));
mouseDiv.addEventListener('contextmenu', e => {
    e.preventDefault();
    alert('Right click triggered');
});
mouseDiv.addEventListener('wheel', () => console.log('Mouse wheel used'));

// ---------------- Keyboard Events ----------------
const keyboardInput = document.getElementById('keyboardInput');
keyboardInput.addEventListener('keydown', () => console.log('Key down'));
keyboardInput.addEventListener('keyup', () => console.log('Key up'));
keyboardInput.addEventListener('keypress', () => console.log('Key press'));

// ---------------- Form/Input Events ----------------
const myForm = document.getElementById('myForm');
myForm.addEventListener('submit', e => {
    e.preventDefault();
    alert('Form submitted');
});
myForm.addEventListener('reset', () => alert('Form reset'));

const nameInput = document.getElementById('nameInput');
nameInput.addEventListener('focus', () => nameInput.style.border = '2px solid green');
nameInput.addEventListener('blur', () => nameInput.style.border = '1px solid black');
nameInput.addEventListener('input', () => console.log('Input changed'));
nameInput.addEventListener('change', () => console.log('Value changed'));
nameInput.addEventListener('invalid', () => console.log('Invalid input'));
nameInput.addEventListener('focusin', () => console.log('Focus in'));
nameInput.addEventListener('focusout', () => console.log('Focus out'));

// ---------------- Clipboard Events ----------------
const clipboardArea = document.getElementById('clipboardArea');
clipboardArea.addEventListener('copy', () => console.log('Copied'));
clipboardArea.addEventListener('cut', () => console.log('Cut'));
clipboardArea.addEventListener('paste', () => console.log('Pasted'));

// ---------------- Drag & Drop Events ----------------
const dragItem = document.getElementById('dragItem');
const dropZone = document.getElementById('dropZone');

dragItem.addEventListener('drag', () => console.log('Dragging'));
dragItem.addEventListener('dragstart', e => e.dataTransfer.setData('text', e.target.id));
dragItem.addEventListener('dragend', () => console.log('Drag ended'));

dropZone.addEventListener('dragenter', () => console.log('Drag entered drop zone'));
dropZone.addEventListener('dragleave', () => console.log('Drag left drop zone'));
dropZone.addEventListener('dragover', e => e.preventDefault());
dropZone.addEventListener('drop', e => {
    e.preventDefault();
    const data = e.dataTransfer.getData('text');
    const draggedElement = document.getElementById(data);
    dropZone.appendChild(draggedElement);
    alert('Dropped!');
});

// ---------------- Touch Events ----------------
const touchDiv = document.getElementById('touchDiv');
touchDiv.addEventListener('touchstart', () => touchDiv.style.backgroundColor = 'orange');
touchDiv.addEventListener('touchend', () => touchDiv.style.backgroundColor = 'lightblue');
touchDiv.addEventListener('touchmove', () => console.log('Touch moving'));
touchDiv.addEventListener('touchcancel', () => console.log('Touch cancelled'));

// ---------------- Pointer Events ----------------
const pointerDiv = document.getElementById('pointerDiv');
pointerDiv.addEventListener('pointerdown', () => pointerDiv.style.backgroundColor = 'pink');
pointerDiv.addEventListener('pointerup', () => pointerDiv.style.backgroundColor = 'lightblue');
pointerDiv.addEventListener('pointermove', () => console.log('Pointer moving'));
pointerDiv.addEventListener('pointerover', () => console.log('Pointer over'));
pointerDiv.addEventListener('pointerout', () => console.log('Pointer out'));
pointerDiv.addEventListener('pointerenter', () => console.log('Pointer enter'));
pointerDiv.addEventListener('pointerleave', () => console.log('Pointer leave'));
pointerDiv.addEventListener('pointercancel', () => console.log('Pointer cancelled'));

// ---------------- Window / Document Events ----------------
window.addEventListener('load', () => console.log('Page loaded'));
window.addEventListener('DOMContentLoaded', () => console.log('DOM fully loaded'));
window.addEventListener('beforeunload', e => e.returnValue = 'Are you sure?');
window.addEventListener('unload', () => console.log('Page unloaded'));
window.addEventListener('resize', () => console.log('Window resized'));
window.addEventListener('scroll', () => console.log('Scrolling'));
window.addEventListener('error', e => console.log('Error occurred:', e.message));

// ---------------- Media Events ----------------
const myVideo = document.getElementById('myVideo');
myVideo.addEventListener('play', () => console.log('Video played'));
myVideo.addEventListener('pause', () => console.log('Video paused'));
myVideo.addEventListener('ended', () => console.log('Video ended'));
myVideo.addEventListener('volumechange', () => console.log('Volume changed'));
myVideo.addEventListener('timeupdate', () => console.log('Current time updated'));
myVideo.addEventListener('seeking', () => console.log('Seeking'));
myVideo.addEventListener('seeked', () => console.log('Seeked'));
myVideo.addEventListener('canplay', () => console.log('Can play video'));
myVideo.addEventListener('canplaythrough', () => console.log('Can play through'));
myVideo.addEventListener('loadeddata', () => console.log('Data loaded'));
myVideo.addEventListener('loadedmetadata', () => console.log('Metadata loaded'));
myVideo.addEventListener('waiting', () => console.log('Waiting for buffer'));
myVideo.addEventListener('progress', () => console.log('Progress event'));
