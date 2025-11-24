import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { BarChart } from "../bar-chart/bar-chart";
import { BubbleChart } from "../bubble-chart/bubble-chart";
import { doughnut } from "../doughnut-chart/doughnut-chart";
import { LineChart } from "../line-chart/line-chart";
import { RadarChart } from "../radar-chart/radar-chart";
import { ScatterChart } from "../scatter-chart/scatter-chart";
import { AreaChart } from "../area-chart/area-chart";
import { PolarAreaChart } from "../polar-chart/polar-chart";

@Component({
  selector: 'app-graphs',
  imports: [BarChart, BubbleChart, doughnut, LineChart, RadarChart, ScatterChart, AreaChart, PolarAreaChart],
  templateUrl: './graphs.html',
  styleUrl: './graphs.css',
})
export class Graphs {

}
