import workerSES from "./worker/mailgun";

async function main() {
  console.log("Started worker");
  workerSES();
}

main()
  .then(() => {
    console.log("Worker completed");
  })
  .catch((error) => {
    console.log("Error: ", error);
  });

