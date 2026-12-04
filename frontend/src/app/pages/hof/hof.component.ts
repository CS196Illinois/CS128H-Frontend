import { Component, OnInit } from "@angular/core";
import data from "../../../assets/hof.json";

@Component({
  selector: "app-hof",
  templateUrl: "./hof.component.html",
  styleUrls: ["./hof.component.scss"],
})
export class HofComponent implements OnInit {
  hofGroups: { semester: string; projects: any[] }[] = [];

  constructor() {}

  ngOnInit() {
    const shuffled = this.shuffle([...data.hof]);

    // Group by semester, keeping the shuffled order within each group.
    const groups = new Map<string, any[]>();
    for (const hof of shuffled) {
      const semester = hof.semester || "Past projects";
      if (!groups.has(semester)) {
        groups.set(semester, []);
      }
      groups.get(semester).push(hof);
    }

    this.hofGroups = [...groups.entries()]
      .map(([semester, projects]) => ({ semester, projects }))
      .sort((a, b) => this.semesterRank(b.semester) - this.semesterRank(a.semester));
  }

  // Higher is newer, so groups sort newest-first. Unparsable catch-all
  // labels like "Past projects" rank below every dated semester.
  semesterRank(semester: string) {
    const match = semester.match(/^(Spring|Summer|Fall)\s+(\d{4})$/);
    if (!match) {
      return -1;
    }
    const seasonRank = { Spring: 1, Summer: 2, Fall: 3 }[match[1]];
    return parseInt(match[2], 10) * 4 + seasonRank;
  }

  // Fisher-Yates shuffle (Knuth Shuffle O(n) runtime complexity) Credit: https://stackoverflow.com/questions/2450954/how-to-randomize-shuffle-a-javascript-array
  shuffle(array) {
    let currentIndex = array.length,
      randomIndex;

    // While there remain elements to shuffle...
    while (currentIndex != 0) {
      // Pick a remaining element...
      randomIndex = Math.floor(Math.random() * currentIndex);
      currentIndex--;

      // And swap it with the current element.
      [array[currentIndex], array[randomIndex]] = [
        array[randomIndex],
        array[currentIndex],
      ];
    }

    return array;
  }
}
