
"use client";

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';
import { Badge } from '@/components/ui/badge';

const centralSubsidies = [
  {
    id: 'pm-kisan',
    title: 'Pradhan Mantri Kisan Samman Nidhi (PM-KISAN)',
    description: 'An income support scheme for all landholding farmer families. The scheme provides a financial benefit of ₹6000 per year, payable in three equal installments.',
    eligibility: 'All landholding farmer families in the country.',
    link: 'https://pmkisan.gov.in/'
  },
  {
    id: 'crop-insurance',
    title: 'Pradhan Mantri Fasal Bima Yojana (PMFBY)',
    description: 'A crop insurance scheme that provides comprehensive insurance coverage against crop failure, helping to stabilize the income of farmers.',
    eligibility: 'All farmers including sharecroppers and tenant farmers growing notified crops in the notified areas are eligible for coverage.',
    link: 'https://pmfby.gov.in/'
  },
  {
    id: 'kcc',
    title: 'Kisan Credit Card (KCC)',
    description: 'Scheme to provide farmers with timely access to credit for their agricultural needs including purchase of inputs and machinery.',
    eligibility: 'All farmers, individuals/joint borrowers who are owner cultivators, tenant farmers, oral lessees & sharecroppers, etc.',
    link: '#'
  }
];

const stateSubsidies = [
  {
    id: 'tn-agri-mechanization',
    title: 'Agricultural Mechanization Scheme',
    description: 'Provides subsidies for the purchase of agricultural machinery and equipment to promote mechanization and improve productivity.',
    eligibility: 'Farmers and farmer groups in Tamil Nadu.',
    link: '#'
  },
  {
    id: 'tn-micro-irrigation',
    title: 'Micro Irrigation Scheme',
    description: 'Promotes water conservation by providing subsidies for installing drip and sprinkler irrigation systems.',
    eligibility: 'All farmers in Tamil Nadu are eligible.',
    link: '#'
  },
  {
    id: 'tn-solar-pumpset',
    title: 'Solar Powered Pumpsets Scheme',
    description: 'Provides 90% subsidy for setting up solar-powered pumpsets for irrigation, reducing dependency on the electricity grid.',
    eligibility: 'Farmers in Tamil Nadu with valid agricultural electricity connections.',
    link: '#'
  }
];

export default function SubsidyPage() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex items-center gap-4 mb-8">
        <Button asChild variant="outline" size="icon">
          <Link href="/">
            <ArrowLeft />
            <span className="sr-only">Back</span>
          </Link>
        </Button>
        <h1 className="text-3xl font-bold">Government Subsidies</h1>
      </div>
      <div className="grid gap-8">
        <Card>
          <CardHeader>
            <CardTitle>Central Government Schemes</CardTitle>
            <CardDescription>
              Subsidies and schemes provided by the central government for farmers across India.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Accordion type="single" collapsible className="w-full">
              {centralSubsidies.map(subsidy => (
                <AccordionItem value={subsidy.id} key={subsidy.id}>
                  <AccordionTrigger>{subsidy.title}</AccordionTrigger>
                  <AccordionContent>
                    <div className="space-y-4">
                      <p>{subsidy.description}</p>
                      <div>
                        <h4 className="font-semibold mb-2">Eligibility</h4>
                        <p>{subsidy.eligibility}</p>
                      </div>
                       {subsidy.link !== '#' && (
                        <Button asChild variant="link" className="p-0 h-auto">
                           <a href={subsidy.link} target="_blank" rel="noopener noreferrer">
                            Learn More <ExternalLink className="ml-2 h-4 w-4" />
                          </a>
                        </Button>
                      )}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Tamil Nadu State Government Schemes</CardTitle>
            <CardDescription>
              Specific subsidies and financial assistance for farmers in Tamil Nadu.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Accordion type="single" collapsible className="w-full">
               {stateSubsidies.map(subsidy => (
                <AccordionItem value={subsidy.id} key={subsidy.id}>
                  <AccordionTrigger>{subsidy.title}</AccordionTrigger>
                  <AccordionContent>
                    <div className="space-y-4">
                      <p>{subsidy.description}</p>
                      <div>
                        <h4 className="font-semibold mb-2">Eligibility</h4>
                        <p>{subsidy.eligibility}</p>
                      </div>
                      {subsidy.link !== '#' && (
                         <Button asChild variant="link" className="p-0 h-auto">
                           <a href={subsidy.link} target="_blank" rel="noopener noreferrer">
                            Learn More <ExternalLink className="ml-2 h-4 w-4" />
                          </a>
                        </Button>
                      )}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
