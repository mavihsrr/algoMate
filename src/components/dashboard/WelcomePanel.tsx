import { Button } from "@/components/ui/button";
import { ArrowRight, Zap, Target } from "lucide-react";

const WelcomePanel = () => {
  return (
    <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-xl shadow-md border border-indigo-100 mb-8 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-indigo-200/20 to-blue-300/20 rounded-full -mr-20 -mt-20 z-0"></div>
      <div className="absolute bottom-0 left-0 w-40 h-40 bg-gradient-to-tr from-blue-200/20 to-indigo-300/20 rounded-full -ml-10 -mb-10 z-0"></div>
      
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between relative z-10">
        <div className="space-y-3">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            Hi, Shivam 👋
          </h1>
          <p className="text-gray-700 text-lg leading-relaxed">
            You're <span className="font-medium text-indigo-600">2 steps</span> from unlocking <span className="font-semibold text-blue-600 px-2 py-1 bg-blue-50 rounded-md">Dynamic Programming</span>
          </p>
          
          <div className="flex items-center gap-2 mt-3">
            <div className="flex -space-x-2">
              <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center text-white text-xs font-bold border-2 border-white">1</div>
              <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white text-xs font-bold border-2 border-white">2</div>
              <div className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center text-gray-500 text-xs font-bold border-2 border-white">3</div>
            </div>
            <span className="text-sm text-gray-500 ml-1">Complete Hash Maps</span>
          </div>
        </div>
        
        <div className="mt-6 md:mt-0">
          <Button className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-6 font-medium rounded-xl shadow-md hover:shadow-lg transition-all">
            <div className="flex flex-col items-center">
              <Target className="w-6 h-6 mb-1" />
              <span className="flex items-center">
                Continue Learning
                <ArrowRight className="w-4 h-4 ml-1" />
              </span>
            </div>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default WelcomePanel;