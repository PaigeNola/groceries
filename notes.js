function speak(word) {
  return () => console.log(word);
}
speak();
const baz = speak("baz");
const wobble = speak("wobble");
baz();
wobble();
