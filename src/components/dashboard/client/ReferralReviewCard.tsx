
'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGift, faStar } from "@fortawesome/free-solid-svg-icons";
import { useToast } from "@/hooks/use-toast";

export default function ReferralReviewCard() {
  const { toast } = useToast();

  const handleReferFriend = () => {
    toast({
      title: "Referral Link Copied (Mock)",
      description: "Your referral link has been copied. Share it with your friends!",
    });
  };

  const handleRateExperience = () => {
    toast({
      title: "Review Submitted (Mock)",
      description: "Thank you for your feedback!",
    });
  };

  return (
    <Card className="hover:shadow-lg transition-shadow duration-300">
      <CardHeader className="p-4">
        <CardTitle className="flex items-center gap-2 text-lg font-semibold">
          <FontAwesomeIcon icon={faGift} className="text-primary h-5 w-5" />
          Share & Earn
        </CardTitle>
        <CardDescription className="text-xs text-muted-foreground pt-1">Love Danmama? Tell your friends or share your experience.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-3 p-4 pt-0">
        <div>
          <h4 className="font-semibold text-sm mb-1">Refer a Friend</h4>
          <p className="text-xs text-muted-foreground mb-3">
            Earn a bonus when your friends purchase a plot through your referral.
          </p>
          <Button onClick={handleReferFriend} size="sm" className="w-full text-xs">
            <FontAwesomeIcon icon={faGift} className="mr-2 h-3.5 w-3.5" /> Refer a Friend (Mock)
          </Button>
        </div>
        <div className="pt-3 border-t">
          <h4 className="font-semibold text-sm mb-1">Rate Your Experience</h4>
          <p className="text-xs text-muted-foreground mb-3">
            Help us improve by sharing your thoughts on your Danmama journey.
          </p>
          <Button variant="outline" onClick={handleRateExperience} size="sm" className="w-full text-xs">
             <FontAwesomeIcon icon={faStar} className="mr-2 h-3.5 w-3.5" /> Rate Us (Mock)
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
    
