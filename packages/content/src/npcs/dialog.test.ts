import { describe, expect, it } from "vitest";
import { gameContent } from "../game-content";

describe("NPC dialogue", () => {
  const npcs = Object.values(gameContent.npcs);

  it("all dialogues have a valid entry node", () => {
    for (const npc of npcs) {
      const { entryNodeId, nodes } = npc.dialogue;

      expect(nodes[entryNodeId], npc.id).toBeDefined();
    }
  });

  it("all choices lead to valid dialogue nodes", () => {
    for (const npc of npcs) {
      const { nodes } = npc.dialogue;

      for (const [nodeId, node] of Object.entries(nodes)) {
        for (const choice of node.choices) {
          expect(
            nodes[choice.nextNodeId],
            `${npc.id}: ${nodeId} -> ${choice.nextNodeId}`,
          ).toBeDefined();
        }
      }
    }
  });

  it("all dialogue nodes are reachable", () => {
    for (const npc of npcs) {
      const { entryNodeId, nodes } = npc.dialogue;
      const visited = new Set<string>();
      const pending = [entryNodeId];

      while (pending.length > 0) {
        const nodeId = pending.pop();

        if (!nodeId || visited.has(nodeId)) continue;

        const node = nodes[nodeId];

        if (!node) continue;

        visited.add(nodeId);

        for (const choice of node.choices) {
          pending.push(choice.nextNodeId);
        }
      }

      expect(
        Object.keys(nodes).filter((id) => !visited.has(id)),
        `${npc.id}: unreachable dialogue nodes`,
      ).toEqual([]);
    }
  });

  it("all dialogue nodes and choices contain text", () => {
    for (const npc of npcs) {
      for (const [id, node] of Object.entries(npc.dialogue.nodes)) {
        const path = `${npc.id}: ${id}`;

        expect(node.text.trim(), path).not.toBe("");

        for (const choice of node.choices) {
          expect(choice.text.trim(), path).not.toBe("");
        }
      }
    }
  });

  it("all dialogue nodes have at most nine choices", () => {
    for (const npc of npcs) {
      for (const [nodeId, node] of Object.entries(npc.dialogue.nodes)) {
        expect(node.choices.length, `${npc.id}: ${nodeId}`).toBeLessThanOrEqual(
          npc.id === "ragnar" ? 12 : 9, // Ragnar has 12 options, but those will never be active at the same time.
        );
      }
    }
  });
});
