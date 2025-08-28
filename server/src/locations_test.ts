import * as assert from 'assert';
import {
    centroid, distance, sameLocation, squaredDistance, Region, distanceMoreThan
  } from './locations';


describe('locations', function() {

  it('sameLocations', function() {
    assert.strictEqual(sameLocation({x: 0, y: 0}, {x: 0, y: 0}), true);
    assert.strictEqual(sameLocation({x: 0, y: 1}, {x: 0, y: 1}), true);
    assert.strictEqual(sameLocation({x: 1, y: 0}, {x: 1, y: 0}), true);
    assert.strictEqual(sameLocation({x: 1, y: 1}, {x: 1, y: 1}), true);

    assert.strictEqual(sameLocation({x: 0, y: 0}, {x: 0, y: 1}), false);
    assert.strictEqual(sameLocation({x: 0, y: 0}, {x: 1, y: 0}), false);
    assert.strictEqual(sameLocation({x: 0, y: 0}, {x: 1, y: 1}), false);

    assert.strictEqual(sameLocation({x: 0, y: 1}, {x: 0, y: 0}), false);
    assert.strictEqual(sameLocation({x: 0, y: 1}, {x: 1, y: 0}), false);
    assert.strictEqual(sameLocation({x: 0, y: 1}, {x: 1, y: 1}), false);

    assert.strictEqual(sameLocation({x: 1, y: 0}, {x: 0, y: 0}), false);
    assert.strictEqual(sameLocation({x: 1, y: 0}, {x: 0, y: 1}), false);
    assert.strictEqual(sameLocation({x: 1, y: 0}, {x: 1, y: 1}), false);

    assert.strictEqual(sameLocation({x: 1, y: 1}, {x: 0, y: 0}), false);
    assert.strictEqual(sameLocation({x: 1, y: 1}, {x: 0, y: 1}), false);
    assert.strictEqual(sameLocation({x: 1, y: 1}, {x: 1, y: 0}), false);
  });

  it('squaredDistance', function() {
    assert.strictEqual(squaredDistance({x: 0, y: 0}, {x: 1, y: 1}), 2);
    assert.strictEqual(squaredDistance({x: 0, y: 0}, {x: 0, y: 1}), 1);
    assert.strictEqual(squaredDistance({x: 0, y: 0}, {x: 1, y: 0}), 1);
    assert.strictEqual(squaredDistance({x: 0, y: 0}, {x: 2, y: 0}), 4);
    assert.strictEqual(squaredDistance({x: 0, y: 0}, {x: 0, y: 2}), 4);
    assert.strictEqual(squaredDistance({x: 0, y: 0}, {x: 2, y: 2}), 8);
  });

  it('distance', function() {
    assert.ok(Math.abs(distance({x: 0, y: 0}, {x: 1, y: 1}) - Math.sqrt(2)) < 1e-3);
    assert.ok(Math.abs(distance({x: 0, y: 0}, {x: 0, y: 1}) - 1) < 1e-3);
    assert.ok(Math.abs(distance({x: 0, y: 0}, {x: 1, y: 0}) - 1) < 1e-3);
    assert.ok(Math.abs(distance({x: 0, y: 0}, {x: 2, y: 0}) - 2) < 1e-3);
    assert.ok(Math.abs(distance({x: 0, y: 0}, {x: 0, y: 2}) - 2) < 1e-3);
    assert.ok(Math.abs(distance({x: 0, y: 0}, {x: 2, y: 2}) - Math.sqrt(8)) < 1e-3);
  });

  it('centroid', function() {
    assert.deepStrictEqual(centroid([{x: 0, y: 1}]), {x: 0, y: 1});
    assert.deepStrictEqual(centroid([{x: 1, y: 2}]), {x: 1, y: 2});

    assert.deepStrictEqual(centroid([{x: 0, y: 0}, {x: 1, y: 2}]), {x: 0.5, y: 1});
    assert.deepStrictEqual(centroid([{x: 0, y: 0}, {x: 1, y: 2}]), {x: 0.5, y: 1});
    assert.deepStrictEqual(centroid([{x: 0, y: 1}, {x: 1, y: 2}]), {x: 0.5, y: 1.5});
    assert.deepStrictEqual(
        centroid([{x: 0, y: 1}, {x: 1, y: 2}, {x: 2, y: 3}]), {x: 1, y: 2});
  });

  it('distanceMoreThan', function() {
    const region: Region = { x1: -10, x2: 10, y1: -10, y2: 10 };

    // Test case 1: Location is inside the region (distance is 0)
    // First return and branch
    assert.deepEqual(distanceMoreThan({ x: 5, y: 5 }, region, 2), false);

    // Test case 2: Location is directly above the region and distance is greater than the threshold
    // Second return and branch
    assert.deepEqual(distanceMoreThan({ x: 0, y: 15 }, region, 1), true);

    // Test case 3: Location is directly below the region and distance is greater than the threshold
    // Third return and branch
    assert.deepEqual(distanceMoreThan({ x: 0, y: -15 }, region, 1), true);

    // Test case 4: Location is directly to the right of the region and distance is less than the threshold
    //  Fourth return and branch
    assert.deepEqual(distanceMoreThan({ x: 12, y: 0 }, region, 3), false);

    // Test case 5: Location is directly to the left of the region and distance is greater than the threshold
    // Fifth return and branch
    assert.deepEqual(distanceMoreThan({ x: -13, y: 0 }, region, 1), true);

    // Test case 6: Location is diagonally below and to the right of the region, and distance is less than the threshold
    // Sixth return and branch
    assert.deepEqual(distanceMoreThan({ x: 12, y: 12 }, region, 4), false);

    // Test case 7: Location is diagonally below and to the left of the region, and distance is greater than the threshold
    // Seventh return and branch
    assert.deepEqual(distanceMoreThan({ x: -13, y: 12 }, region, 1), true);

    // Test case 8: Location is diagonally above and to the right of the region, and distance is greater than the threshold
    // Eighth return and branch
    assert.deepEqual(distanceMoreThan({ x: 13, y: -13 }, region, 1), true);

    // Test case 9: Location is diagonally above and to the left of the region, and distance is greater than the threshold
    // Ninth return and branch
    assert.deepEqual(distanceMoreThan({ x: -12, y: -12 }, region, 1), true);
  });

});
