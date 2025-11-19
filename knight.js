let knightMoves = (startNode, endNode) => {
	// store parentsent of node at [x][y]
	let parents = new Array(8);

	// store distances of node [x][y] from starting node
	let distances = new Array(8);
	for (let i = 0; i < distances.length; i++) {
		distances[i] = new Array(8).fill(Infinity);
		parents[i] = new Array(8).fill(-1);
	}

	/**
	 * Returns an array all possible moves a knight can make at one tile
	 * @param {[x, y]} node - current node knight is on
	 * @returns {Array} of possible moves
	 */
	let getPossibleMoves = (node) => {
		// use this to get all nodes knight can go to from one node
		let calc = [
			[1, 2],
			[2, 1],
			[1, -2],
			[2, -1],
			[-1, 2],
			[-2, 1],
			[-1, -2],
			[-2, -1],
		];

		let possMoves = [];

		// do calculations and push only valid nodes to the array
		for (let i = 0; i < calc.length; i++) {
			let pair = [node[0] + calc[i][0], node[1] + calc[i][1]];
			if (pair[0] >= 0 && pair[1] >= 0 && pair[0] <= 7 && pair[1] <= 7) {
				possMoves.push(pair);
			}
		}

		return possMoves;
	};

	/**
	 * Fill in distance and parents tables while doing a breadth-first search
	 * @param {[x, y]} currNode - the node in which to start the bfs
	 * @source https://www.geeksforgeeks.org/dsa/shortest-path-unweighted-graph/
	 */
	let gatherInfoBfs = (currNode) => {
		let queue = [];

		// add current node to queue
		queue.push(currNode);

		// set distances this node's distance to 0 bc it is the start node
		distances[currNode[0]][currNode[1]] = 0;

		// while queue isn't empty
		while (queue.length > 0) {
			// get next node in queue
			currNode = queue.shift();

			// get all possible moves knight can make from this node
			let possMoves = getPossibleMoves(currNode);

			// add possible moves to the queue
			for (let i = 0; i < possMoves.length; i++) {
				// get x and y values from possible node we can move to
				let x = possMoves[i][0];
				let y = possMoves[i][1];

				// check if the node has been visited already
				// if a distancesance hasn't been assigned, we haven't visited it
				if (distances[x][y] === Infinity) {
					// store the parentsent of this calcacent node
					parents[x][y] = currNode;
					// store the distancesance of this calcacent node from source
					distances[x][y] = distances[currNode[0]][currNode[1]] + 1;
					// add to queue
					queue.push(possMoves[i]);
				}
			}
		}
	};

	// gather info
	gatherInfoBfs(startNode);

	// time to work backwards
	let path = [];

	// starting at the end node
	let currNode = endNode;

	// add it to the path
	path.push(endNode);

	// while there is a parent to the current node
	while (parents[currNode[0]][currNode[1]] !== -1) {
		// add the parent to the path
		path.push(parents[currNode[0]][currNode[1]]);
		// set current node to the parent
		currNode = parents[currNode[0]][currNode[1]];
	}

	// print results
	console.log(
		`You made it in ${
			distances[endNode[0]][endNode[1]]
		} moves! Here is your path: `
	);

	const finalPath = path.reverse();

	for (let i = 0; i < finalPath.length; i++) {
		console.log(finalPath[i]);
	}
};

knightMoves([3, 3], [7, 7]);
