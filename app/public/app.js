const form = document.querySelector("#planForm");
const situationField = document.querySelector("#situation");
const goalField = document.querySelector("#goal");
const peopleField = document.querySelector("#peopleInput");
const generateButton = document.querySelector("#generateButton");
const result = document.querySelector("#planResult");
const charCount = document.querySelector("#charCount");
const modeBadge = document.querySelector("#modeBadge");

fetch("/api/status")
  .then((response) => response.json())
  .then(({ ready }) => {
    modeBadge.lastChild.textContent = ready ? " AI READY" : " SAMPLE MODE";
    modeBadge.title = ready ? "AI is configured on this server." : "Add an API key to enable AI plans.";
  })
  .catch(() => {
    modeBadge.lastChild.textContent = " SAMPLE MODE";
    modeBadge.title = "Use the sample plan or start the local server.";
  });

situationField.addEventListener("input", () => {
  charCount.textContent = `${situationField.value.length.toLocaleString()} / 1,400`;
});

document.querySelectorAll(".check-button").forEach((button) => {
  button.addEventListener("click", () => {
    const done = button.classList.toggle("done");
    button.setAttribute("aria-pressed", String(done));
  });
});

document.querySelector("#sampleButton").addEventListener("click", () => {
  situationField.value = "Dad enjoys an afternoon walk, but the weather has been unpredictable. We'd like a flexible backup plan that still gives him a choice.";
  goalField.value = "Keep a routine flexible";
  peopleField.value = "Me and my sibling";
  charCount.textContent = `${situationField.value.length} / 1,400`;
  situationField.focus();
  situationField.scrollIntoView({ behavior: "smooth", block: "center" });
});

function renderPlan(plan, label) {
  result.replaceChildren();
  result.hidden = false;
  const tag = document.createElement("div");
  tag.className = "result-label";
  tag.textContent = label;
  const heading = document.createElement("h3");
  heading.textContent = "A few thoughtful next steps";
  const summary = document.createElement("p");
  summary.className = "plan-summary";
  summary.textContent = plan.summary;
  const list = document.createElement("ol");
  list.className = "plan-steps";
  for (const [index, step] of plan.steps.entries()) {
    const item = document.createElement("li");
    const number = document.createElement("span");
    number.className = "step-number";
    number.textContent = String(index + 1);
    const content = document.createElement("div");
    const title = document.createElement("strong");
    title.textContent = step.title;
    content.append(title, document.createTextNode(`${step.detail} (${step.owner})`));
    item.append(number, content);
    list.append(item);
  }
  const message = document.createElement("p");
  message.className = "plan-message";
  message.textContent = `A message to share: “${plan.message}”`;
  const professional = document.createElement("p");
  professional.className = "plan-question";
  professional.textContent = `For a care professional: ${plan.ask_a_professional}`;
  result.append(tag, heading, summary, list, message, professional);
  result.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

const samplePlan = {
  summary: "Keep the routine familiar while leaving an easy indoor option open. Let Dad choose what feels right on the day.",
  steps: [
    { title: "Check the weather together", detail: "Choose a comfortable time and agree that plans can change.", owner: "Maya" },
    { title: "Offer a simple backup", detail: "If it rains, try a short indoor stretch or sit by an open window together.", owner: "Dad chooses" },
    { title: "Share the update", detail: "Let your sibling know what Dad preferred so the next check-in feels familiar.", owner: "Maya" },
  ],
  message: "Would you rather take a short walk later or have a relaxed afternoon at home? We can decide together.",
  ask_a_professional: "No professional question is needed for this routine coordination request.",
};

document.querySelector("#demoButton").addEventListener("click", () => {
  renderPlan(samplePlan, "SAMPLE PLAN · DEMO ONLY");
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const situation = situationField.value.trim();
  if (!situation) {
    situationField.focus();
    situationField.setCustomValidity("Describe a routine or coordination task first.");
    situationField.reportValidity();
    situationField.addEventListener("input", () => situationField.setCustomValidity(""), { once: true });
    return;
  }

  result.hidden = false;
  result.replaceChildren();
  const status = document.createElement("p");
  status.className = "status-line";
  status.textContent = "Thinking through a gentle plan…";
  result.append(status);
  generateButton.disabled = true;
  generateButton.innerHTML = "<span>✳</span> Making your plan…";
  try {
    const response = await fetch("/api/plan", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ situation, goal: goalField.value, people: peopleField.value.trim() }),
    });
    const payload = await response.json();
    if (!response.ok) throw new Error(payload.error || "The plan could not be created.");
    renderPlan(payload.plan, "YOUR PLAN");
  } catch (error) {
    result.replaceChildren();
    result.hidden = false;
    const message = document.createElement("p");
    message.className = "error-message";
    message.textContent = error.message.includes("Failed to fetch")
      ? "The AI connection isn't available yet. Add your API key to the server environment or try the sample plan."
      : error.message;
    result.append(message);
  } finally {
    generateButton.disabled = false;
    generateButton.innerHTML = "<span>✳</span> Make a plan <span class=\"arrow\">→</span>";
  }
});

