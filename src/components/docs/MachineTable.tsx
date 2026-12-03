import { asMarkdown } from "fumadocs-core/server";
import { MACHINE } from "@/lib/docs";

/** The computer minimum, smallest and comfortable for a team. */
export function MachineTable() {
  asMarkdown(); // render as Markdown for AI too (llms.txt, Copy Markdown)
  return (
    <table className="doc-table" aria-label="The computer it needs">
      <thead>
        <tr>
          <th scope="col">Part</th>
          <th scope="col">Smallest</th>
          <th scope="col">Comfortable for a team</th>
        </tr>
      </thead>
      <tbody>
        {MACHINE.map((row) => (
          <tr key={row.part}>
            <td>{row.part}</td>
            <td data-label="Smallest">{row.smallest}</td>
            <td data-label="Comfortable for a team">{row.team}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
