'use client';

import { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { PolicyDetail } from '../components/PolicyDetail';
import { RelatedPolicies } from '../components/RelatedPolicies';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { ArrowLeft, FileText, AlertCircle } from 'lucide-react';
import { usePolicies } from '../hooks/usePolicies';
import Link from 'next/link';

export default function PolicyDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { policies, loading, error, getPolicyById, getRelatedPolicies } = usePolicies();
  const [policy, setPolicy] = useState(null);
  const [relatedPolicies, setRelatedPolicies] = useState([]);

  useEffect(() => {
    if (params.id && policies.length > 0) {
      const foundPolicy = getPolicyById(params.id as string);
      if (foundPolicy) {
        setPolicy(foundPolicy);
        const related = getRelatedPolicies(foundPolicy.id, 6);
        setRelatedPolicies(related);
      }
    }
  }, [params.id, policies, getPolicyById, getRelatedPolicies]);

  const handleBack = () => {
    if (window.history.length > 2) {
      router.back();
    } else {
      router.push('/policies');
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <Button
            variant="outline"
            onClick={handleBack}
            className="mb-4"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Policies
          </Button>
        </div>

        <div className="space-y-6">
          {/* Header Skeleton */}
          <div className="space-y-4">
            <Skeleton className="h-8 w-32" />
            <Skeleton className="h-12 w-3/4" />
            <div className="flex items-center gap-4">
              <Skeleton className="h-6 w-24" />
              <Skeleton className="h-6 w-20" />
              <Skeleton className="h-6 w-32" />
            </div>
          </div>

          {/* Content Skeleton */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <Card>
                <CardContent className="p-6">
                  <Skeleton className="h-6 w-32 mb-4" />
                  <div className="space-y-3">
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-3/4" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <Skeleton className="h-6 w-32 mb-4" />
                  <div className="space-y-3">
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-2/3" />
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar Skeleton */}
            <div className="space-y-6">
              <Card>
                <CardContent className="p-6">
                  <Skeleton className="h-6 w-32 mb-4" />
                  <div className="space-y-3">
                    <Skeleton className="h-16 w-full" />
                    <Skeleton className="h-16 w-full" />
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <Skeleton className="h-6 w-32 mb-4" />
                  <div className="flex flex-wrap gap-2">
                    <Skeleton className="h-6 w-16" />
                    <Skeleton className="h-6 w-20" />
                    <Skeleton className="h-6 w-18" />
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <Button
            variant="outline"
            onClick={handleBack}
            className="mb-4"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Policies
          </Button>
        </div>

        <Card className="max-w-2xl mx-auto">
          <CardContent className="p-8 text-center">
            <div className="text-red-500 mb-4">
              <AlertCircle className="h-12 w-12 mx-auto mb-2" />
              <h2 className="text-xl font-semibold mb-2">Error Loading Policy</h2>
              <p className="text-muted-foreground mb-4">{error}</p>
            </div>
            <div className="flex gap-2 justify-center">
              <Button onClick={() => window.location.reload()}>
                Try Again
              </Button>
              <Button variant="outline" asChild>
                <Link href="/policies">
                  <FileText className="h-4 w-4 mr-2" />
                  Browse All Policies
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!policy) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="mb-6">
          <Button
            variant="outline"
            onClick={handleBack}
            className="mb-4"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Policies
          </Button>
        </div>

        <Card className="max-w-2xl mx-auto">
          <CardContent className="p-8 text-center">
            <div className="text-muted-foreground mb-4">
              <FileText className="h-12 w-12 mx-auto mb-2" />
              <h2 className="text-xl font-semibold mb-2">Policy Not Found</h2>
              <p className="text-muted-foreground mb-4">
                The policy you're looking for doesn't exist or has been removed.
              </p>
            </div>
            <Button asChild>
              <Link href="/policies">
                <FileText className="h-4 w-4 mr-2" />
                Browse All Policies
              </Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Back Button */}
      <div className="mb-6">
        <Button
          variant="outline"
          onClick={handleBack}
          className="mb-4"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Policies
        </Button>
      </div>

      {/* Policy Detail */}
      <PolicyDetail 
        policy={policy} 
        relatedPolicies={relatedPolicies}
      />

      {/* Related Policies Section */}
      {relatedPolicies.length > 0 && (
        <div className="mt-12">
          <RelatedPolicies 
            policies={relatedPolicies}
            currentPolicyId={policy.id}
            maxItems={6}
            title="Related Policies"
            showViewAll={true}
          />
        </div>
      )}

      {/* Quick Actions */}
      <div className="mt-12">
        <Card>
          <CardContent className="p-6">
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <h3 className="font-semibold mb-1">Need more information?</h3>
                <p className="text-sm text-muted-foreground">
                  Browse our complete collection of climate finance policies and frameworks.
                </p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" asChild>
                  <Link href="/policies">
                    <FileText className="h-4 w-4 mr-2" />
                    All Policies
                  </Link>
                </Button>
                <Button asChild>
                  <Link href="/contact">
                    Contact Support
                  </Link>
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}