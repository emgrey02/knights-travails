let knightMoves = (startNode, endNode) => {
	let path = [];

	let queue = [];

	let visited = [];

	let possPaths = [];

	let count = 0;

	let adj = [
		[1, 2],
		[2, 1],
		[1, -2],
		[2, -1],
		[-1, 2],
		[-2, 1],
		[-1, -2],
		[-2, -1],
	];

	let getAdjNodes = (node) => {
		let adjNodes = [];

		for (let i = 0; i < adj.length; i++) {
			let pair = [node[0] + adj[i][0], node[1] + adj[i][1]];
			if (pair[0] >= 0 && pair[1] >= 0 && pair[0] <= 7 && pair[1] <= 7) {
				adjNodes.push(pair);
			}
		}

		return adjNodes;
	};

	let searchGraph = (currNode, endNode) => {
		// add current node to visited array
		visited.push(currNode);
		count++;
		console.log(endNode);

		// get all possible moves knight can make from this node
		let adjNodes = getAdjNodes(currNode);

		// add these possible moves to the queue
		for (let i = 0; i < adjNodes.length; i++) {
			queue.push(adjNodes[i]);
		}

		// while queue isn't empty
		while (queue.length > 0) {
			currNode = queue.shift();
			count++;

			if (currNode[0] == endNode[0] && currNode[1] == endNode[1]) {
				visited.push(currNode);
				return visited;
			}

			// get all possible moves knight can make from this node
			let adjNodes = getAdjNodes(currNode);

			// add possible moves to the queue
			for (let i = 0; i < adjNodes.length; i++) {
				// check if the node has been visited
				let alreadyVisited = false;
				for (let j = 0; j < visited.length; j++) {
					if (
						visited[j][0] == adjNodes[i][0] &&
						visited[j][1] == adjNodes[i][1]
					) {
						alreadyVisited = true;
					}
				}

				if (!alreadyVisited) {
					// check if the node is already in the queue
					let alreadyQueued = false;
					for (let j = 0; j < queue.length; j++) {
						if (
							queue[j][0] == adjNodes[i][0] &&
							queue[j][1] == adjNodes[i][1]
						) {
							alreadyQueued = true;
						}
					}
					// finally, add it to the queue
					if (!alreadyQueued) {
						queue.push(adjNodes[i]);
					}
				}
			}
			visited.push(currNode);
		}
		return null;
	};

	return searchGraph(startNode, endNode);
};

console.log(knightMoves([0, 0], [2, 1]));
