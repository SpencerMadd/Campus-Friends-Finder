import * as assert from 'assert';
import { buildTree, findClosestInTree, closestInTree, LocationTree } from './location_tree';
import { Location, Region } from './locations';


describe('location_tree', function() {

  it('buildTree', function() {
    assert.deepStrictEqual(buildTree([]), {kind: "empty"});

    assert.deepStrictEqual(buildTree([{x: 1, y: 1}]),
        {kind: "single", loc: {x: 1, y: 1}});
    assert.deepStrictEqual(buildTree([{x: 2, y: 2}]),
        {kind: "single", loc: {x: 2, y: 2}});

    assert.deepStrictEqual(buildTree([{x: 1, y: 1}, {x: 3, y: 3}]),
        {kind: "split", at: {x: 2, y: 2},
         nw: {kind: "single", loc: {x: 1, y: 1}},
         ne: {kind: "empty"},
         sw: {kind: "empty"},
         se: {kind: "single", loc: {x: 3, y: 3}}});
    assert.deepStrictEqual(buildTree([{x: 1, y: 3}, {x: 3, y: 1}]),
        {kind: "split", at: {x: 2, y: 2},
         nw: {kind: "empty"},
         ne: {kind: "single", loc: {x: 3, y: 1}},
         sw: {kind: "single", loc: {x: 1, y: 3}},
         se: {kind: "empty"}});

    assert.deepStrictEqual(buildTree(
        [{x: 1, y: 1}, {x: 3, y: 3}, {x: 5, y: 5}, {x: 7, y: 7}]),
        {kind: "split", at: {x: 4, y: 4},
         nw: {kind: "split", at: {x: 2, y: 2},
              nw: {kind: "single", loc: {x: 1, y: 1}},
              ne: {kind: "empty"},
              sw: {kind: "empty"},
              se: {kind: "single", loc: {x: 3, y: 3}}},
         ne: {kind: "empty"},
         sw: {kind: "empty"},
         se: {kind: "split", at: {x: 6, y: 6},
              nw: {kind: "single", loc: {x: 5, y: 5}},
              ne: {kind: "empty"},
              sw: {kind: "empty"},
              se: {kind: "single", loc: {x: 7, y: 7}}}});
    assert.deepStrictEqual(buildTree(
        [{x: 0, y: 0}, {x: 1, y: 1}, {x: 2, y: 2}, {x: 3, y: 3}, {x: 4, y: 4}]),
        {kind: "split", at: {x: 2, y: 2},
          nw: {kind: "split", at: {x: 0.5, y: 0.5},
            nw: {kind: "single", loc: {x: 0, y: 0}},
            ne: {kind: "empty"},
            sw: {kind: "empty"},
            se: {kind: "single", loc: {x: 1, y: 1}}},
          ne: {kind: "empty"},
          sw: {kind: "empty"},
          se: {kind: "split", at: {x: 3, y: 3},
              nw: {kind: "single", loc: {x: 2, y: 2}},
              ne: {kind: "empty"},
              sw: {kind: "empty"},
              se: {kind: "split", at: {x: 3.5, y: 3.5},
                nw: {kind: "single", loc: {x: 3, y: 3}},
                ne: {kind: "empty"},
                sw: {kind: "empty"},
                se: {kind: "single", loc: {x: 4, y: 4}}}}});
    assert.deepStrictEqual(buildTree(
        [{x: 1, y: 1}, {x: 3, y: 3}, {x: 5, y: 3}, {x: 7, y: 1},
         {x: 1, y: 7}, {x: 3, y: 5}, {x: 5, y: 5}, {x: 7, y: 7}]),
        {kind: "split", at: {x: 4, y: 4},
         nw: {kind: "split", at: {x: 2, y: 2},
              nw: {kind: "single", loc: {x: 1, y: 1}},
              ne: {kind: "empty"},
              sw: {kind: "empty"},
              se: {kind: "single", loc: {x: 3, y: 3}}},
         ne: {kind: "split", at: {x: 6, y: 2},
              nw: {kind: "empty"},
              sw: {kind: "single", loc: {x: 5, y: 3}},
              ne: {kind: "single", loc: {x: 7, y: 1}},
              se: {kind: "empty"}},
         sw: {kind: "split", at: {x: 2, y: 6},
              nw: {kind: "empty"},
              ne: {kind: "single", loc: {x: 3, y: 5}},
              sw: {kind: "single", loc: {x: 1, y: 7}},
              se: {kind: "empty"}},
         se: {kind: "split", at: {x: 6, y: 6},
              nw: {kind: "single", loc: {x: 5, y: 5}},
              ne: {kind: "empty"},
              sw: {kind: "empty"},
              se: {kind: "single", loc: {x: 7, y: 7}}}});
  });

  it('closestInTree', function() {
    // Test case 1: Far tree (location is outside the bounds)
    const farTree: LocationTree = { kind: "single", loc: { x: 50, y: 50 } };
    const farBounds: Region = { x1: 40, x2: 60, y1: 40, y2: 60 };
    const initialClosest = { loc: { x: 0, y: 0 }, dist: 10 };
    const location: Location = { x: 5, y: 5 };
    assert.deepStrictEqual(closestInTree(farTree, location, farBounds, initialClosest), initialClosest);
  
    // Test case 2: Empty tree (should return the initial closest)
    const emptyTree: LocationTree = { kind: "empty" };
    const bounds: Region = { x1: 0, x2: 20, y1: 0, y2: 20 };
    assert.deepStrictEqual(closestInTree(emptyTree, location, bounds, initialClosest), initialClosest);
  
    // Test case 3: Single-node tree (location is close to the node)
    const singleTree: LocationTree = { kind: "single", loc: { x: 8, y: 8 } };
    const locationClose: Location = { x: 9, y: 9 };
    assert.deepStrictEqual(closestInTree(singleTree, locationClose, bounds, initialClosest), {
      loc: { x: 8, y: 8 },
      dist: Math.sqrt(2)
    });
  
    // Test case 4: Single-node tree (initial closest is closer than the node)
    const closestClose = { loc: { x: 9, y: 9 }, dist: 1 };
    assert.deepStrictEqual(closestInTree(singleTree, location, bounds, closestClose), closestClose);
  
    // Test case 5: Split-node tree (location in NW quadrant)
    const splitTree: LocationTree = {
      kind: "split",
      at: { x: 10, y: 10 },
      nw: { kind: "single", loc: { x: 5, y: 5 } },
      ne: { kind: "single", loc: { x: 15, y: 5 } },
      sw: { kind: "single", loc: { x: 5, y: 15 } },
      se: { kind: "single", loc: { x: 15, y: 15 } }
    };
    assert.deepStrictEqual(closestInTree(splitTree, { x: 6, y: 6 }, bounds, initialClosest).loc, { x: 5, y: 5 });
  
    // Test case 6: Split-node tree (location in NE quadrant)
    assert.deepStrictEqual(closestInTree(splitTree, { x: 12, y: 6 }, bounds, initialClosest).loc, { x: 15, y: 5 });
  
    // Test case 7: Split-node tree (location in SW quadrant)
    assert.deepStrictEqual(closestInTree(splitTree, { x: 6, y: 12 }, bounds, initialClosest).loc, { x: 5, y: 15 });
  
    // Test case 8: Split-node tree (location in SE quadrant)
    assert.deepStrictEqual(closestInTree(splitTree, { x: 12, y: 12 }, bounds, initialClosest).loc, { x: 15, y: 15 });
  
    // Test case 9: Deeply nested split-node tree (recursion coverage)
    const deepTree: LocationTree = {
      kind: "split",
      at: { x: 10, y: 10 },
      nw: {
        kind: "split",
        at: { x: 5, y: 5 },
        nw: { kind: "single", loc: { x: 2, y: 2 } },
        ne: { kind: "single", loc: { x: 7, y: 2 } },
        sw: { kind: "single", loc: { x: 2, y: 7 } },
        se: { kind: "single", loc: { x: 7, y: 7 } }
      },
      ne: { kind: "single", loc: { x: 15, y: 5 } },
      sw: { kind: "single", loc: { x: 5, y: 15 } },
      se: { kind: "single", loc: { x: 18, y: 18 } }
    };
    assert.deepStrictEqual(closestInTree(deepTree, { x: 1, y: 1 }, bounds, initialClosest).loc, { x: 2, y: 2 });
  });

  it('findClosestInTree', function() {
    assert.deepStrictEqual(findClosestInTree(
        buildTree([{x: 2, y: 1}]),
        [{x: 1, y: 1}]),
      [{x: 2, y: 1}, 1]);
    assert.deepStrictEqual(findClosestInTree(
        buildTree([{x: 3, y: 1}, {x: 2, y: 1}, {x: 1, y: 3}]),
        [{x: 1, y: 1}]),
      [{x: 2, y: 1}, 1]);
    assert.deepStrictEqual(findClosestInTree(
        buildTree([{x: 1, y: 1}, {x: 1, y: 5}, {x: 5, y: 1}, {x: 5, y: 5}]),
        [{x: 2, y: 1}]),
      [{x: 1, y: 1}, 1]);
    assert.deepStrictEqual(findClosestInTree(
        buildTree([{x: 1, y: 1}, {x: 1, y: 5}, {x: 5, y: 1}, {x: 5, y: 5}]),
        [{x: 2, y: 1}, {x: 4.9, y: 4.9}]),
      [{x: 5, y: 5}, Math.sqrt((5-4.9)**2+(5-4.9)**2)]);
    assert.deepStrictEqual(findClosestInTree(
        buildTree([{x: 1, y: 1}, {x: 1, y: 5}, {x: 5, y: 1}, {x: 5, y: 5}]),
        [{x: 2, y: 1}, {x: -1, y: -1}]),
      [{x: 1, y: 1}, 1]);
    assert.deepStrictEqual(findClosestInTree(
        buildTree([{x: 1, y: 1}, {x: 1, y: 5}, {x: 5, y: 1}, {x: 5, y: 5}]),
        [{x: 4, y: 1}, {x: -1, y: -1}, {x: 10, y: 10}]),
      [{x: 5, y: 1}, 1]);
  });


});
