import { Switch, Route, Router as WouterRouter } from "wouter";
import Layout from "@/components/Layout";
import Home from "@/pages/Home";
import About from "@/pages/About";
import Programs from "@/pages/Programs";
import Vision from "@/pages/Vision";
import StartHere from "@/pages/StartHere";
import Tools from "@/pages/Tools";
import Resources from "@/pages/Resources";
import Voices from "@/pages/Voices";
import ShareYourStory from "@/pages/ShareYourStory";
import Event from "@/pages/Event";
import GetInvolved from "@/pages/GetInvolved";
import Funders from "@/pages/Funders";
import AppPage from "@/pages/AppPage";
import ArticleTrauma from "@/pages/ArticleTrauma";
import ArticleFlashbacks from "@/pages/ArticleFlashbacks";
import ArticleBoundaries from "@/pages/ArticleBoundaries";
import ArticleCreativeHealing from "@/pages/ArticleCreativeHealing";
import OnlineJournal from "@/pages/OnlineJournal";
import NotFound from "@/pages/NotFound";

function Router() {
  return (
    <Layout>
      <Switch>
        <Route path="/" component={Home} />
        <Route path="/about" component={About} />
        <Route path="/programs" component={Programs} />
        <Route path="/vision" component={Vision} />
        <Route path="/start-here" component={StartHere} />
        <Route path="/tools" component={Tools} />
        <Route path="/resources" component={Resources} />
        <Route path="/voices" component={Voices} />
        <Route path="/share-your-story" component={ShareYourStory} />
        <Route path="/event" component={Event} />
        <Route path="/get-involved" component={GetInvolved} />
        <Route path="/funders" component={Funders} />
        <Route path="/app" component={AppPage} />
        <Route path="/article-trauma" component={ArticleTrauma} />
        <Route path="/article-emotional-flashbacks" component={ArticleFlashbacks} />
        <Route path="/article-boundaries" component={ArticleBoundaries} />
        <Route path="/article-creative-healing" component={ArticleCreativeHealing} />
        <Route path="/online-journal" component={OnlineJournal} />
        <Route component={NotFound} />
      </Switch>
    </Layout>
  );
}

function App() {
  return (
    <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
      <Router />
    </WouterRouter>
  );
}

export default App;
