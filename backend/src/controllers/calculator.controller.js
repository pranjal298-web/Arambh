import prisma from '../utils/prisma.js';

// Feature 11: Skill-to-Certification ROI Calculator
export const calculateCertificationROI = async (req, res, next) => {
  try {
    const {
      certificationCost = 40000,
      currentSalary = 1800000,
      expectedIncreasePct = 20,
      completionWeeks = 12,
    } = req.body;

    const cost = Number(certificationCost);
    const salary = Number(currentSalary);
    const increasePct = Number(expectedIncreasePct);

    const estimatedAnnualIncrease = (salary * increasePct) / 100;
    const estimatedNewSalary = salary + estimatedAnnualIncrease;

    // Monthly incremental earnings
    const monthlyIncremental = estimatedAnnualIncrease / 12;
    const paybackPeriodMonths = monthlyIncremental > 0 ? Math.round((cost / monthlyIncremental) * 10) / 10 : null;

    // 3-year estimated ROI
    const threeYearGain = estimatedAnnualIncrease * 3 - cost;
    const estimatedRoiPct = cost > 0 ? Math.round((threeYearGain / cost) * 100) : 0;

    res.json({
      success: true,
      calculation: {
        certificationCost: cost,
        currentSalary: salary,
        expectedIncreasePct: increasePct,
        completionWeeks: Number(completionWeeks),
        estimatedAnnualIncrease: Math.round(estimatedAnnualIncrease),
        estimatedNewSalary: Math.round(estimatedNewSalary),
        paybackPeriodMonths: paybackPeriodMonths,
        threeYearNetGain: Math.round(threeYearGain),
        estimatedRoiPct,
        disclaimer: 'Calculated figures are estimates based on illustrative market assumptions, not guaranteed salary outcomes. Actual offers depend on role, location, experience and interview performance.',
      },
    });
  } catch (err) {
    next(err);
  }
};

// Feature 12: Salary & Benefits Equivalency Calculator
export const calculateSalaryEquivalency = async (req, res, next) => {
  try {
    const {
      previousBasePay = 1400000,
      csdBenefits = 120000,
      housingBenefits = 360000,
      medicalBenefits = 180000,
      pensionRelatedIncome = 0,
      taxAdvantageFactor = 1.18, // Military allowances often enjoy tax exemptions (Field, High Altitude, Transport)
    } = req.body;

    const base = Number(previousBasePay);
    const csd = Number(csdBenefits);
    const housing = Number(housingBenefits);
    const medical = Number(medicalBenefits);
    const pension = Number(pensionRelatedIncome);
    const taxFactor = Number(taxAdvantageFactor);

    // Military compensation has heavy non-taxable / subsidized perks.
    // In corporate India, a civilian salary must be higher to provide equivalent disposable income.
    const directMilitaryPerks = csd + housing + medical;
    const adjustedRealMilitaryValue = (base + directMilitaryPerks) * taxFactor;

    // Estimated equivalent civilian CTC range (typically 20% to 35% higher to balance out perks)
    const minCivilianEquivalent = Math.round(adjustedRealMilitaryValue * 1.15);
    const maxCivilianEquivalent = Math.round(adjustedRealMilitaryValue * 1.35);

    res.json({
      success: true,
      calculation: {
        militaryDirectCash: base,
        militaryPerksValue: directMilitaryPerks,
        totalEffectiveMilitaryWorth: Math.round(adjustedRealMilitaryValue),
        pensionRelatedIncome: pension,
        estimatedCivilianCtcMin: minCivilianEquivalent,
        estimatedCivilianCtcMax: maxCivilianEquivalent,
        monthlyCivilianGrossMin: Math.round(minCivilianEquivalent / 12),
        monthlyCivilianGrossMax: Math.round(maxCivilianEquivalent / 12),
        breakdown: [
          { component: 'Base Armed Forces Pay & Allowances', value: base },
          { component: 'Canteen (CSD) Savings & Concessions', value: csd },
          { component: 'Government Accommodation / HRA Value', value: housing },
          { component: 'Comprehensive Family Healthcare (ECHS/Military Hospitals)', value: medical },
        ],
        disclaimer: 'This calculator is strictly an illustrative simulation tool to help veterans understand civilian cost-to-company (CTC) structures. It does not constitute official financial, tax, or pension advisory.',
      },
    });
  } catch (err) {
    next(err);
  }
};

export const getCertifications = async (req, res, next) => {
  try {
    const certifications = await prisma.certification.findMany({
      orderBy: { standardCost: 'asc' },
    });
    res.json({ success: true, certifications });
  } catch (err) {
    next(err);
  }
};
