"use strict";

var Square = function Square(n) {
  return n * n;
};
var Greeting = function Greeting() {
  var name = "Tom",
    time = "evening";
  return "Hello ".concat(name, ", how are you this ").concat(time, "?");
};