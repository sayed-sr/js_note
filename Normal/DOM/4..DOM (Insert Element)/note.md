Insert Elements (Addition Of Elements):

Step1: Creation of element
let elem = document.createElement('div');


Step2: Creation of element

node.append(elem): adds at the end of node (inside)
node.prepend(elem): adds at the start of node (inside)
node.after(elem): adds after the node (outside)
node.before(elem): adds before the node (outside)
node.inserAdjacent Element(position, elem): positon can be "beforebegin", "afterbegin", "beforeend", "afterend"


Deletion of Elements:
node.remove()





============parent=============


Parent Node
node.parentNode: Returns the immediate parent of a node (could be an Element, Document, or DocumentFragment).


Common Parent Methods
replaceChild(newChild, oldChild): Replaces an existing child node with a new one.
appendChild(child): Adds a child node to the end of the parent's children list.
insertBefore(newNode, referenceNode): Inserts a new node before a specified existing child node.
removeChild(child): Removes a specified child node from the parent.

Note:
sometimes you see appendChild and removeChild in older code. (only work with nodes and not with strings like text).