import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { UserProfile, MealPlan, GoalInfoType } from "./data";

interface PdfData {
  profile: UserProfile;
  plan: MealPlan;
  bmi: string | null;
  bmiCategory: string;
  bmr: number;
  tdee: number;
  targetCalories: number;
  totalNutrients: { cal: number; protein: number; carbs: number; fat: number; fiber: number };
  goalInfo: GoalInfoType;
}

export function downloadMealPlanPdf(data: PdfData) {
  const { profile, plan, bmi, bmiCategory, bmr, tdee, targetCalories, totalNutrients, goalInfo } = data;
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.getWidth();

  // Header
  doc.setFillColor(13, 17, 23);
  doc.rect(0, 0, pageWidth, 45, "F");
  doc.setFillColor(0, 212, 170);
  doc.rect(0, 42, pageWidth, 3, "F");

  doc.setTextColor(0, 212, 170);
  doc.setFontSize(28);
  doc.setFont("helvetica", "bold");
  doc.text("NutriAI Pro", 20, 22);

  doc.setTextColor(230, 237, 243);
  doc.setFontSize(11);
  doc.setFont("helvetica", "normal");
  doc.text("Your Personalized Meal Plan", 20, 32);

  doc.setTextColor(139, 148, 158);
  doc.setFontSize(9);
  doc.text(`Generated: ${new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}`, 20, 39);

  // User Profile Section
  let y = 55;
  doc.setTextColor(0, 212, 170);
  doc.setFontSize(14);
  doc.setFont("helvetica", "bold");
  doc.text("User Profile", 20, y);
  y += 8;

  doc.setDrawColor(48, 54, 61);
  doc.line(20, y, pageWidth - 20, y);
  y += 8;

  const profileData = [
    ["Name", profile.name || "N/A"],
    ["Age", `${profile.age} years`],
    ["Gender", profile.gender],
    ["Weight", `${profile.weight} kg`],
    ["Height", `${profile.height} cm`],
    ["Goal", `${goalInfo.icon} ${profile.goal}`],
    ["Diet Type", profile.diet],
    ["Activity Level", profile.activity],
  ];

  doc.setFontSize(10);
  profileData.forEach(([label, value]) => {
    doc.setTextColor(139, 148, 158);
    doc.setFont("helvetica", "normal");
    doc.text(`${label}:`, 25, y);
    doc.setTextColor(230, 237, 243);
    doc.setFont("helvetica", "bold");
    doc.text(value, 80, y);
    y += 6;
  });

  // Health Metrics
  y += 6;
  doc.setTextColor(0, 212, 170);
  doc.setFontSize(14);
  doc.setFont("helvetica", "bold");
  doc.text("Health Metrics", 20, y);
  y += 8;
  doc.setDrawColor(48, 54, 61);
  doc.line(20, y, pageWidth - 20, y);
  y += 10;

  const metrics = [
    ["BMI", `${bmi} (${bmiCategory})`],
    ["BMR", `${bmr} kcal/day`],
    ["TDEE", `${tdee} kcal/day`],
    ["Target Calories", `${targetCalories} kcal/day`],
  ];

  const metricWidth = (pageWidth - 40) / 4;
  metrics.forEach(([label, value], i) => {
    const x = 20 + i * metricWidth;
    doc.setFillColor(28, 35, 48);
    doc.roundedRect(x, y - 4, metricWidth - 5, 22, 3, 3, "F");
    doc.setTextColor(139, 148, 158);
    doc.setFontSize(8);
    doc.setFont("helvetica", "normal");
    doc.text(label, x + (metricWidth - 5) / 2, y + 3, { align: "center" });
    doc.setTextColor(0, 212, 170);
    doc.setFontSize(10);
    doc.setFont("helvetica", "bold");
    doc.text(value, x + (metricWidth - 5) / 2, y + 13, { align: "center" });
  });

  y += 30;

  // Daily Meal Plan
  doc.setTextColor(0, 212, 170);
  doc.setFontSize(14);
  doc.setFont("helvetica", "bold");
  doc.text("Today's Meal Plan", 20, y);
  y += 4;

  const meals = [
    ["Breakfast", plan.breakfast],
    ["Lunch", plan.lunch],
    ["Dinner", plan.dinner],
    ["Snack 1", plan.snack1],
    ["Snack 2", plan.snack2],
  ].filter(([, m]) => m);

  const tableData = meals.map(([label, meal]) => {
    const m = meal as any;
    return [
      `${m.emoji} ${label}`,
      m.name,
      `${m.cal}`,
      `${m.protein}g`,
      `${m.carbs}g`,
      `${m.fat}g`,
      `${m.fiber}g`,
      m.time,
    ];
  });

  // Add totals row
  tableData.push([
    "TOTAL",
    "",
    `${totalNutrients.cal}`,
    `${totalNutrients.protein}g`,
    `${totalNutrients.carbs}g`,
    `${totalNutrients.fat}g`,
    `${totalNutrients.fiber}g`,
    "",
  ]);

  autoTable(doc, {
    startY: y + 2,
    head: [["Meal", "Dish", "Cal", "Protein", "Carbs", "Fat", "Fiber", "Time"]],
    body: tableData,
    theme: "grid",
    styles: {
      fillColor: [28, 35, 48],
      textColor: [230, 237, 243],
      fontSize: 9,
      cellPadding: 4,
      lineColor: [48, 54, 61],
      lineWidth: 0.3,
    },
    headStyles: {
      fillColor: [0, 168, 135],
      textColor: [13, 17, 23],
      fontStyle: "bold",
      fontSize: 9,
    },
    alternateRowStyles: {
      fillColor: [22, 27, 34],
    },
    columnStyles: {
      0: { cellWidth: 28 },
      1: { cellWidth: 45 },
    },
    didParseCell: (data) => {
      if (data.row.index === tableData.length - 1) {
        data.cell.styles.fillColor = [0, 212, 170];
        data.cell.styles.textColor = [13, 17, 23];
        data.cell.styles.fontStyle = "bold";
      }
    },
  });

  // Sleep & Tips on page 2
  doc.addPage();

  y = 20;
  doc.setFillColor(13, 17, 23);
  doc.rect(0, 0, pageWidth, pageWidth * 2, "F");

  // Sleep Recommendation
  doc.setTextColor(0, 212, 170);
  doc.setFontSize(14);
  doc.setFont("helvetica", "bold");
  doc.text("Sleep Recommendation", 20, y);
  y += 8;
  doc.setDrawColor(48, 54, 61);
  doc.line(20, y, pageWidth - 20, y);
  y += 10;

  const sleepData: Record<string, { hours: string; tip: string }> = {
    "Weight Loss": { hours: "7-8 hours", tip: "Poor sleep increases ghrelin (hunger hormone). Prioritize sleep to reduce cravings." },
    "Muscle Gain": { hours: "8-9 hours", tip: "Growth hormone peaks during deep sleep - essential for muscle recovery." },
    "Maintenance": { hours: "7-8 hours", tip: "Consistent sleep schedule supports metabolic balance and energy." },
    "Diabetes Management": { hours: "7-8 hours", tip: "Sleep deprivation impairs insulin sensitivity. Maintain regular sleep." },
    "Heart Health": { hours: "7-8 hours", tip: "Less than 6 hours of sleep raises cardiovascular risk by 20%." },
    "Plant-Based Performance": { hours: "7-9 hours", tip: "Plant athletes need adequate sleep for amino acid synthesis and recovery." },
    "Senior Vitality": { hours: "7-8 hours", tip: "Quality sleep supports cognitive function and bone density in seniors." },
    "Athletic Endurance": { hours: "8-10 hours", tip: "Elite athletes sleep 9+ hours. Sleep is your #1 recovery tool." },
  };

  const sleep = sleepData[profile.goal] || sleepData["Maintenance"];

  doc.setFillColor(28, 35, 48);
  doc.roundedRect(20, y - 4, pageWidth - 40, 28, 3, 3, "F");
  doc.setTextColor(188, 140, 255);
  doc.setFontSize(16);
  doc.text(`Recommended: ${sleep.hours}`, 30, y + 6);
  doc.setTextColor(230, 237, 243);
  doc.setFontSize(10);
  doc.setFont("helvetica", "normal");
  const tipLines = doc.splitTextToSize(sleep.tip, pageWidth - 70);
  doc.text(tipLines, 30, y + 16);
  y += 36;

  doc.setTextColor(139, 148, 158);
  doc.setFontSize(9);
  doc.text("Avoid caffeine after 2 PM  |  No screens 30 min before bed  |  Keep room at 18-20°C", 20, y);
  y += 16;

  // Meal Time Schedule
  doc.setTextColor(0, 212, 170);
  doc.setFontSize(14);
  doc.setFont("helvetica", "bold");
  doc.text("Recommended Meal Times", 20, y);
  y += 8;
  doc.setDrawColor(48, 54, 61);
  doc.line(20, y, pageWidth - 20, y);
  y += 8;

  const mealTimes: Record<string, string[][]> = {
    "Weight Loss": [["Breakfast", "8:00 AM"], ["Lunch", "12:30 PM"], ["Snack", "3:30 PM"], ["Dinner", "6:30 PM"]],
    "Muscle Gain": [["Breakfast", "7:00 AM"], ["Mid-Morning", "10:00 AM"], ["Lunch", "1:00 PM"], ["Pre-Workout", "4:00 PM"], ["Dinner", "7:30 PM"]],
    "Maintenance": [["Breakfast", "8:00 AM"], ["Lunch", "1:00 PM"], ["Snack", "4:00 PM"], ["Dinner", "7:00 PM"]],
    "Diabetes Management": [["Breakfast", "7:30 AM"], ["Mid-Morning", "10:00 AM"], ["Lunch", "12:30 PM"], ["Snack", "3:30 PM"], ["Dinner", "6:00 PM"]],
    "Heart Health": [["Breakfast", "7:30 AM"], ["Lunch", "12:30 PM"], ["Snack", "4:00 PM"], ["Dinner", "7:00 PM"]],
    "Plant-Based Performance": [["Breakfast", "7:00 AM"], ["Mid-Morning", "10:00 AM"], ["Lunch", "1:00 PM"], ["Pre-Workout", "4:00 PM"], ["Dinner", "7:30 PM"]],
    "Senior Vitality": [["Breakfast", "8:00 AM"], ["Mid-Morning", "10:30 AM"], ["Lunch", "12:30 PM"], ["Snack", "3:00 PM"], ["Dinner", "5:30 PM"]],
    "Athletic Endurance": [["Pre-Training", "6:30 AM"], ["Post-Training", "9:00 AM"], ["Lunch", "12:30 PM"], ["Fuel", "3:30 PM"], ["Dinner", "7:00 PM"]],
  };

  const times = mealTimes[profile.goal] || mealTimes["Maintenance"];

  autoTable(doc, {
    startY: y,
    head: [["Meal", "Suggested Time"]],
    body: times,
    theme: "grid",
    styles: {
      fillColor: [28, 35, 48],
      textColor: [230, 237, 243],
      fontSize: 11,
      cellPadding: 6,
      lineColor: [48, 54, 61],
      lineWidth: 0.3,
    },
    headStyles: {
      fillColor: [0, 168, 135],
      textColor: [13, 17, 23],
      fontStyle: "bold",
    },
    alternateRowStyles: {
      fillColor: [22, 27, 34],
    },
  });

  // Footer tip
  const finalY = (doc as any).lastAutoTable.finalY + 15;
  doc.setFillColor(28, 35, 48);
  doc.roundedRect(20, finalY, pageWidth - 40, 20, 3, 3, "F");
  doc.setTextColor(240, 180, 41);
  doc.setFontSize(10);
  doc.setFont("helvetica", "bold");
  doc.text("Pro Tip: Consistency is key! Eat within 30 min of these times for optimal metabolism.", 30, finalY + 12);

  // Footer
  const footerY = doc.internal.pageSize.getHeight() - 15;
  doc.setTextColor(72, 79, 88);
  doc.setFontSize(8);
  doc.setFont("helvetica", "normal");
  doc.text("Generated by NutriAI Pro — Your Intelligent Nutrition Companion", pageWidth / 2, footerY, { align: "center" });

  doc.save(`NutriAI_MealPlan_${profile.name || "User"}.pdf`);
}
