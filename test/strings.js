import { describe, test } from "node:test";
import { strictEqual, throws } from "node:assert";
import { strings } from "../dist/tiny-strings.cjs";

describe("Testing functionality", () => {
  test("It should extract all strings from an Object", () => {
    const results = strings({
      id: "test-123",
      email: "test@example.com",
      "field1:field2": "d,e",
      description: 'this field has "embed quotes"',
      object: {
        abc: true,
        def: false,
      },
      array: [
        "ghi",
        1234,
        "other string",
        {
          nested: true,
        },
      ],
    });
    const expectedResult = [
      "test-123",
      "test@example.com",
      "d,e",
      'this field has "embed quotes"',
      "ghi",
      "other string",
    ];
    strictEqual(
      JSON.stringify(results),
      JSON.stringify(expectedResult),
      "Arrays of strings should match",
    );
  });

  test("It should extract all strings (including keys) from an Object", () => {
    const results = strings(
      {
        id: "test-123",
        email: "test@example.com",
        "field1:field2": "d,e",
        description: 'this field has "embed quotes"',
        object: {
          abc: true,
          def: false,
        },
        array: [
          "ghi",
          1234,
          "other string",
          {
            nested: true,
          },
        ],
      },
      true,
    );
    const expectedResult = [
      "id",
      "email",
      "field1:field2",
      "description",
      "object",
      "array",
      "test-123",
      "test@example.com",
      "d,e",
      'this field has "embed quotes"',
      "abc",
      "def",
      "ghi",
      "other string",
      "nested",
    ];
    strictEqual(
      JSON.stringify(results),
      JSON.stringify(expectedResult),
      "Arrays of strings should match",
    );
  });

  test("It should extract all strings from an Array of Objects", () => {
    const results = strings([
      {
        id: "test-123",
        email: "test@example.com",
        "field1:field2": "d,e",
        description: 'this field has "embed quotes"',
        object: {
          abc: true,
          def: false,
        },
        array: [
          "ghi",
          1234,
          "other string",
          {
            nested: "nested value",
          },
          ["nested array"],
        ],
      },
    ]);
    const expectedResult = [
      "test-123",
      "test@example.com",
      "d,e",
      'this field has "embed quotes"',
      "ghi",
      "other string",
      "nested value",
      "nested array",
    ];
    strictEqual(
      JSON.stringify(results),
      JSON.stringify(expectedResult),
      "Arrays of strings should match",
    );
  });

  test("It should extract all strings from an Array of Objects", () => {
    const results = strings(
      [
        {
          id: "test-123",
          email: "test@example.com",
          "field1:field2": "d,e",
          description: 'this field has "embed quotes"',
          object: {
            abc: true,
            def: false,
            invalid: null,
          },
          array: [
            "ghi",
            1234,
            "other string",
            {
              nested: "nested value",
            },
            ["nested array"],
            null,
          ],
        },
      ],
      false,
      ["nested"],
    );
    const expectedResult = [
      "test-123",
      "test@example.com",
      "d,e",
      'this field has "embed quotes"',
      "ghi",
      "other string",
      "nested array",
    ];
    strictEqual(
      JSON.stringify(results),
      JSON.stringify(expectedResult),
      "Arrays of strings should match",
    );
  });

  test("It should throw a TypeError if receiving a String", () => {
    throws(() => strings("invalid"), TypeError);
  });

  test("It should throw a TypeError if receiving a Number", () => {
    throws(() => strings(123), TypeError);
  });

  test("It should throw a TypeError if receiving a Boolean", () => {
    throws(() => strings(false), TypeError);
  });

  test("It should throw a TypeError if receiving undefined", () => {
    throws(() => strings(undefined), TypeError);
  });

  test("It should throw a TypeError if receiving null", () => {
    throws(() => strings(null), TypeError);
  });

  test("It should throw a TypeError if receiving a Set", () => {
    throws(() => strings(new Set()), TypeError);
  });

  test("It should throw a TypeError if receiving a Map", () => {
    throws(() => strings(new Map()), TypeError);
  });

  test("It should throw a TypeError if receiving a WeakMap", () => {
    throws(() => strings(new WeakMap()), TypeError);
  });

  test("It should throw a TypeError if receiving a WeakSet", () => {
    throws(() => strings(new WeakSet()), TypeError);
  });

  test("It should throw a TypeError if receiving a WeakRef", () => {
    throws(() => strings(new WeakRef()), TypeError);
  });
});
