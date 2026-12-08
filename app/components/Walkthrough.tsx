"use client";

import { useEffect, useRef, useState } from "react";
import type { Scenario } from "../content";
import { PanelView } from "./Panels";

const STEP_MS = 3200;

export function Walkthrough({ scenarios, title }: { scenarios: Scenario[]; title: string }) {
  const [scenarioIndex, setScenarioIndex] = useState(0);
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const list = useRef<HTMLOListElement>(null);

  const scenario = scenarios[scenarioIndex];
  const steps = scenario.steps;
  const current = steps[step];
  const last = steps.length - 1;

  useEffect(() => {
    if (!playing) return;
    if (step >= last) {
      setPlaying(false);
      return;
    }
    timer.current = setTimeout(() => setStep((value) => value + 1), STEP_MS);
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [playing, step, last]);

  useEffect(() => {
    const container = list.current;
    if (!container || container.scrollWidth <= container.clientWidth) return;
    const active = container.querySelector<HTMLElement>('[aria-current="step"]');
    if (active) container.scrollTo({ left: active.offsetLeft - container.clientWidth / 2 + active.offsetWidth / 2, behavior: "smooth" });
  }, [step, scenarioIndex]);

  const go = (next: number) => {
    setPlaying(false);
    setStep(Math.max(0, Math.min(last, next)));
  };

  const play = () => {
    if (playing) {
      setPlaying(false);
      return;
    }
    if (step >= last) setStep(0);
    setPlaying(true);
  };

  return (
    <div className="walk">
      <div className="walk-glow" aria-hidden="true" />
      <div className="walk-shell" role="region" aria-label={`${title} walkthrough`}>
        <div className="walk-top">
          <span className="walk-label">Sample walkthrough with illustrative data</span>
          {scenarios.length > 1 ? (
            <div className="scenario-tabs" role="group" aria-label="Choose a scenario">
              {scenarios.map((item, index) => (
                <button
                  key={item.name}
                  type="button"
                  aria-pressed={index === scenarioIndex}
                  onClick={() => {
                    setPlaying(false);
                    setScenarioIndex(index);
                    setStep(0);
                  }}
                >
                  {item.name}
                </button>
              ))}
            </div>
          ) : (
            <span className="walk-label plain">{scenario.name}</span>
          )}
        </div>
        <div className="progress" aria-hidden="true"><span style={{ width: `${((step + 1) / steps.length) * 100}%` }} /></div>
        <div className="walk-body">
          <ol className="walk-steps" ref={list}>
            {steps.map((item, index) => (
              <li key={item.title}>
                <button
                  type="button"
                  className={index < step ? "done" : ""}
                  aria-current={index === step ? "step" : undefined}
                  onClick={() => go(index)}
                >
                  <span className="n">{index + 1}</span>
                  <span>{item.title}</span>
                </button>
              </li>
            ))}
          </ol>
          <div className="walk-stage">
            <div className="cap" aria-live="polite">
              <h4>{current.title}</h4>
              <p>{current.caption}</p>
            </div>
            <div className="walk-panel" key={`${scenarioIndex}-${step}`}>
              <PanelView panel={current.panel} />
            </div>
            <div className="walk-controls">
              <button type="button" className="ctl play" onClick={play}>
                {playing ? "Pause" : step >= last ? "Replay" : "Play"}
              </button>
              <div className="group">
                <button type="button" className="ctl" onClick={() => go(step - 1)} disabled={step === 0}>Previous</button>
                <button type="button" className="ctl" onClick={() => go(step + 1)} disabled={step === last}>Next step</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
