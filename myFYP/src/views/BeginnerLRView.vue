<template>
    <nav class="navbar navbar-expand-md navbar-dark bg-primary">
        <div class="container-fluid">
            <a class="navbar-brand">Hi! {{userName}}</a>
            <button class="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                <span class="navbar-toggler-icon"></span>
            </button>
            <div class="collapse navbar-collapse" id="navbarSupportedContent">
                <ul class="navbar-nav me-auto mb-2 mb-lg-0">
                    <li class="nav-item active">
                        <a class="nav-link" :href="`/beginnerlogin/beginner?type=${route.query.type}&token=${route.query.token}`">Home</a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" href="#">Learning Resources <span class="sr-only">(current)</span></a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" :href="`/beginnerlogin/beginner/recommendation?type=${route.query.type}&token=${route.query.token}`" id="psr">Popular Stock Recommendations</a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" :href="`/beginnerlogin/beginner/feedback?type=${route.query.type}&token=${route.query.token}`" id="feedback">Feedback</a>
                    </li>
                </ul>
                <button type="submit" class="btn btn-outline-light custom-btn" @click="logout">Logout</button>
            </div>
        </div>
    </nav>
    <br>
    <h4>Basic Konwledge about Stock</h4>
    <br>
    <div class="row">
        <div class="card mb-3 col-sm-4 col-md-4 col-lg-4">
            <img src="data:image/jpeg;base64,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" class="card-img-top" style=" height: 250px">
            <div class="card-body">
                <h5 class="card-title">What is stock</h5>
                <p class="card-text">Stocks are financial instruments that represent ownership in a company. When you buy stocks, you become a shareholder of the company. Stocks are traded on stock exchanges, and their prices can fluctuate based on various factors. Investing in stocks offers the potential for capital appreciation and dividends, but it also carries risks.</p>
                <BButton variant="primary" type="button" v-b-modal.modal-center1>Know detail</BButton>
            </div>
        </div>
        <div class="card mb-3 col-sm-4 col-md-4 col-lg-4">
            <img src="data:image/jpeg;base64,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" class="card-img-top" style="height: 250px">
            <div class="card-body">
                <h5 class="card-title">What is stock symbol</h5>
                <p class="card-text">A stock symbol, also known as a ticker symbol, is a unique series of letters or characters used to identify a publicly traded company on a stock exchange. It is a short and memorable code that helps investors and financial professionals track and differentiate specific stocks. Different stock exchanges may have their own requirements for stock symbols, and some companies may have multiple symbols for different classes of stock.</p>
                <BButton type="button" variant="primary" v-b-modal.modal-center2>Know detail</BButton>
            </div>
        </div>
        <div class="card mb-3 col-sm-4 col-md-4 col-lg-4">
            <img src="https://miro.medium.com/v2/resize:fit:1013/1*4fu8Ggh1xnkCm1vjgUKGMg.png" class="card-img-top" style="height: 250px">
            <div class="card-body">
                <h5 class="card-title">What is stock price</h5>
                <p class="card-text">Stock price refers to the current market value at which a single share of a company's stock is traded. It is determined by factors such as financial performance, market conditions, and investor sentiment. Stock prices fluctuate throughout the trading day and are quoted as bid and ask prices. Investors monitor stock prices to evaluate their investments and make trading decisions. Stock prices can change rapidly due to various factors and external events.</p>
                <BButton type="button" variant="primary" v-b-modal.modal-center3>Know detail</BButton>
            </div>
        </div>
    </div>
    <br>
    <div class="row">
        <div class="card mb-3 col-sm-4 col-md-4 col-lg-4">
            <img src="https://www.smallcase.com/wp-content/uploads/2023/04/SEO_Market-Capitalization-1.png" class="card-img-top" style="height: 250px">
            <div class="card-body">
                <h5 class="card-title">What is market capitalization</h5>
                <p class="card-text">Stock market capitalization, also known as market cap, is a measure of a company's total value in the stock market. It is calculated by multiplying the current stock price by the total number of outstanding shares. Market capitalization helps gauge a company's size and is used to categorize companies into different segments. Investors consider market cap when making investment decisions. Market capitalization can change over time due to market fluctuations and corporate actions.</p>
                <BButton type="button" variant="primary" v-b-modal.modal-center4>Know detail</BButton>
            </div>
        </div>
        <div class="card mb-3 col-sm-4 col-md-4 col-lg-4">
            <img src="https://i.ytimg.com/vi/v7YcwwUD4a4/maxresdefault.jpg" class="card-img-top" style="height: 250px">
            <div class="card-body">
                <h5 class="card-title">What is stock sector</h5>
                <p class="card-text">A stock sector is a categorization of companies based on their industry or business activity. It allows for easy comparison and evaluation of companies within the same sector. Sectors provide insights into industry-specific trends and performance. Investors use sector analysis to diversify their portfolios and manage risk. However, the classification of companies into sectors may vary, and some companies may operate in multiple sectors.</p>
                <BButton type="button" variant="primary" v-b-modal.modal-center5>Know detail</BButton>
            </div>
        </div>
        <div class="card mb-3 col-sm-4 col-md-4 col-lg-4">
            <img src="https://www.wallstreetsurvivor.com/wp-content/uploads/2020/03/stock-recommendations-300x157.png" class="card-img-top" style="height: 250px">
            <div class="card-body">
                <h5 class="card-title">What is stock recommendation trends</h5>
                <p class="card-text">Stock recommendation trends involve tracking and analyzing the recommendations made by financial analysts or brokerage firms regarding specific stocks. It provides insights into the sentiment and consensus among analysts regarding a particular stock. Recommendations can include buy, sell, hold, or other ratings. Monitoring recommendation trends helps investors understand market sentiment and analysts' views on a stock. However, it's important to consider other factors and conduct thorough research before making investment decisions.</p>
                <BButton type="button" variant="primary" v-b-modal.modal-center6>Know detail</BButton>
            </div>
        </div>
    </div>
    <br>
    <div class="row">
        <div class="card mb-3 col-sm-4 col-md-4 col-lg-4">
            <img src="https://pbs.twimg.com/media/GGtb_3MXYAADgny.jpg" class="card-img-top" style="height: 250px">
            <div class="card-body">
                <h5 class="card-title">What is stock earning surprise</h5>
                <p class="card-text">Stock earnings surprise refers to the difference between a company's actual earnings and the earnings expected by analysts or the market. Positive earnings surprises occur when reported earnings exceed expectations, while negative surprises happen when reported earnings fall short. Earnings surprises can impact investor sentiment and influence stock prices. However, it's important to consider other factors when evaluating an investment. Earnings surprises are based on market expectations and should be analyzed alongside other information for a comprehensive investment decision.</p>
                <BButton type="button" variant="primary" v-b-modal.modal-center7>Know detail</BButton>
            </div>
        </div>
        <div class="card mb-3 col-sm-4 col-md-4 col-lg-4">
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTWEr_LF5sBsVi_JhduzuACsBsUUsRz5AajfiaoBeQ11Q&s" class="card-img-top" style="height: 250px">
            <div class="card-body">
                <h5 class="card-title">What is stock earning per share(EPS)</h5>
                <p class="card-text">Earnings per share (EPS) is a financial metric that measures the portion of a company's profit allocated to each outstanding share of its common stock. It is calculated by dividing the company's net income by the total number of outstanding shares. EPS is used to assess a company's profitability and is compared to other companies in the industry. Higher EPS generally indicates higher profitability, while lower EPS may indicate lower profitability. EPS should be considered alongside other financial metrics and factors when evaluating an investment opportunity.</p>
                <BButton type="button" variant="primary" v-b-modal.modal-center8>Know detail</BButton>
            </div>
        </div>
        <div class="card mb-3 col-sm-4 col-md-4 col-lg-4">
            <img src="https://www.wallstreetmojo.com/wp-content/uploads/2021/06/Stock-Beta.jpg" class="card-img-top" style="height: 250px">
            <div class="card-body">
                <h5 class="card-title">What is the Beta of the stock</h5>
                <p class="card-text">The beta of a stock is a measure of its sensitivity to market movements. It quantifies the stock's volatility in relation to a benchmark index, such as the overall market. A beta of 1 indicates that the stock moves in line with the market, while a beta greater than 1 suggests higher volatility, and a beta less than 1 indicates lower volatility. Beta is used by investors to assess the risk and potential returns of a stock. However, it should be considered alongside other factors when making investment decisions.</p>
                <BButton type="button" variant="primary" v-b-modal.modal-center9>Know detail</BButton>
            </div>
        </div>
    </div>
    <BModal id="modal-center1" centered title="Stock" ok-only>
        <p class="my-4">
            Stock refers to a type of financial instrument that represents ownership in a company. When you buy a stock, you essentially become a shareholder or partial owner of the company. Companies issue stocks as a way to raise capital or funds for their operations and expansion.
        </p>
        <p class="my-4">
            Stocks are typically traded on stock exchanges, such as the New York Stock Exchange (NYSE) or NASDAQ. Investors can buy and sell stocks through brokerage firms or online trading platforms. The price of a stock can fluctuate based on various factors, including the company's financial performance, market conditions, industry trends, and investor sentiment.
        </p>
        <p class="my-4">
            Owning stocks can provide potential returns through capital appreciation (increase in stock price) and dividends (share of company profits distributed to shareholders). However, investing in stocks also carries risks, as the value of a stock can decline, and there are no guaranteed returns.
        </p>
        <p class="my-4">
            It's important to note that this information is accurate as of my last training in September 2021, and the stock market and related regulations may have evolved since then.
        </p>
    </BModal>
    <BModal id="modal-center2" centered title="Stock symbol" ok-only>
        <p class="my-4">
            A stock symbol, also known as a ticker symbol, is a unique series of letters or characters that represents a particular publicly traded company on a stock exchange. Stock symbols are used to identify and differentiate one company's stock from another.
        </p>
        <p class="my-4">
            Stock symbols are typically short and memorable, consisting of a combination of letters, numbers, or a combination of both. For example, "AAPL" is the stock symbol for Apple Inc., and "GOOGL" is the stock symbol for Alphabet Inc. (Google).
        </p>
        <p class="my-4">
            These symbols are used by investors, traders, and financial professionals to quickly and easily identify and track the performance of specific stocks. When placing an order to buy or sell a stock, the stock symbol is used to ensure that the intended stock is accurately identified.
        </p>
        <p class="my-4">
            It's important to note that different stock exchanges may have their own specific requirements and conventions for stock symbols. Additionally, some companies may have multiple classes of stock, each with its own unique symbol.
        </p>
    </BModal>
    <BModal id="modal-center3" centered title="Stock price" ok-only>
        <p class="my-4">
            Stock price refers to the current market value at which a single share of a company's stock is being traded on a stock exchange. It represents the monetary value that investors are willing to pay for ownership in the company at a given point in time.
        </p>
        <p class="my-4">
            The stock price is determined by various factors, including the company's financial performance, market conditions, industry trends, investor sentiment, and supply and demand dynamics in the market. The price of a stock can fluctuate throughout the trading day as buyers and sellers place orders and execute trades.
        </p>
        <p class="my-4">
            Stock prices are typically quoted as bid and ask prices. The bid price refers to the highest price that a buyer is willing to pay for the stock, while the ask price represents the lowest price at which a seller is willing to sell. The difference between the bid and ask prices is called the bid-ask spread.
        </p>
        <p class="my-4">
            Investors and traders monitor stock prices to assess the performance of their investments and make decisions regarding buying or selling stocks. Stock prices are prominently displayed on financial news platforms, trading platforms, and stock exchange websites.
        </p>
        <p class="my-4">
            It's important to note that stock prices can be influenced by various factors and may change rapidly due to market conditions and other external events.
        </p>
    </BModal>
    <BModal id="modal-center4" centered title="Market capitalization" ok-only>
        <p class="my-4">
            Stock market capitalization, also known as market cap, is a measure of the total value of a publicly traded company. It is calculated by multiplying the current market price of a company's stock by the total number of outstanding shares.
        </p>
        <p class="my-4">
            Market capitalization provides an indication of a company's size and worth in the stock market. It is widely used by investors, analysts, and financial professionals to gauge the relative size of companies and make comparisons.
        </p>
        <p class="my-4">
            Based on market capitalization, companies are typically categorized into different segments, such as large-cap, mid-cap, and small-cap. The classification may vary, but generally, large-cap companies have a higher market capitalization, while small-cap companies have a lower market capitalization.
        </p>
        <p class="my-4">
            Investors often consider market capitalization when constructing investment portfolios or assessing the risk and potential returns of a particular investment. It's important to note that market capitalization can change over time as the stock price and the number of outstanding shares fluctuate in response to market dynamics and corporate actions.
        </p>
        <p class="my-4">
            In summary, stock market capitalization represents the total value of a company's outstanding shares and is a key metric used to assess a company's size and relative worth in the stock market.
        </p>
    </BModal>
    <BModal id="modal-center5" centered title="Stock sector" ok-only>
        <p class="my-4">
            A stock sector, also known as an industry sector or simply sector, refers to a categorization of companies based on the nature of their business activities. Stocks within the same sector are grouped together because they operate in similar industries or sectors of the economy.
        </p>
        <p class="my-4">
            The stock market classifies companies into different sectors to allow investors, analysts, and financial professionals to easily compare and evaluate companies within the same industry. Some common sectors include technology, healthcare, financial services, consumer goods, energy, and telecommunications, among others.
        </p>
        <p class="my-4">
            Companies within a particular sector often face similar market conditions, regulatory frameworks, and competitive dynamics. Therefore, grouping stocks into sectors can provide insights into the overall performance and trends of specific industries or sectors of the economy.
        </p>
        <p class="my-4">
            Sector analysis is frequently used by investors to diversify their portfolios and manage risk. By investing in stocks from different sectors, investors can potentially reduce their exposure to risks specific to a single industry or sector.
        </p>
        <p class="my-4">
            It's important to note that the classification of companies into sectors may vary depending on the index or stock market classification system being used. Additionally, some companies may operate in multiple sectors, in which case they may be classified under the sector that represents their primary business activity.
        </p>
        <p class="my-4">
            In summary, a stock sector refers to a grouping of companies based on their industry or business activity. It helps investors and analysts compare and evaluate companies within the same industry, manage risk, and gain insights into sector-specific trends and performance.
        </p>
    </BModal>
    <BModal id="modal-center6" centered title="Recommendation trend" ok-only>
        <p class="my-4">
            Stock recommendation trends refer to the analysis and tracking of the recommendations made by financial analysts or brokerage firms regarding specific stocks. It involves monitoring the changes in recommendations over time to gauge the sentiment and consensus among analysts regarding a particular stock.
        </p>
        <p class="my-4">
            Stock recommendation trends can include various types of recommendations, such as buy, sell, hold, overweight, underweight, or strong buy/strong sell. These recommendations are often based on the analysts' assessments of a company's financial performance, industry outlook, competitive position, and other relevant factors.
        </p>
        <p class="my-4">
            Tracking stock recommendation trends can provide insights into market sentiment and the consensus view on a particular stock. It can help investors understand how analysts perceive the investment potential of a stock and whether sentiment is positive, negative, or neutral.
        </p>
        <p class="my-4">
            Investors may consider stock recommendation trends as one of many factors when making investment decisions. However, it's important to note that stock recommendations are subjective opinions and should be evaluated alongside other fundamental and technical analysis.
        </p>
        <p class="my-4">
            It's worth mentioning that stock recommendation trends can be influenced by factors such as market conditions, industry trends, company-specific news, and changes in analysts' views. Therefore, it's advisable to consider a range of information sources and conduct thorough research before making investment decisions.
        </p>
        <p class="my-4">
            Please note that the availability and reliability of stock recommendation data may vary, and it's essential to use reputable sources for accurate and up-to-date information.
        </p>
    </BModal>
    <BModal id="modal-center7" centered title="Earning surprise" ok-only>
        <p class="my-4">
            Stock earnings surprise refers to the difference between a company's actual earnings and the earnings that were expected by analysts or the market. It occurs when a company's reported earnings significantly deviate from the consensus estimates.
        </p>
        <p class="my-4">
            When a company releases its earnings report, analysts and investors typically have expectations or forecasts for the company's earnings per share (EPS) based on various factors such as previous performance, industry trends, and guidance provided by the company. If the reported earnings exceed the expectations, it is considered a positive earnings surprise. Conversely, if the reported earnings fall short of the expectations, it is considered a negative earnings surprise.
        </p>
        <p class="my-4">
            The stock price of a company can be influenced by the magnitude and direction of the earnings surprise. Positive earnings surprises often lead to increased investor confidence and can result in a rise in the stock price. Conversely, negative earnings surprises can negatively impact investor sentiment and may cause the stock price to decline.
        </p>
        <p class="my-4">
            Earnings surprises can provide valuable information to investors, as they reflect the company's actual performance relative to market expectations. However, it's important to note that earnings surprises alone do not determine the long-term value or prospects of a company. Other factors, such as revenue growth, profit margins, competitive landscape, and overall market conditions, should also be considered when evaluating an investment.
        </p>
        <p class="my-4">
            It's worth mentioning that stock earnings surprises are based on market expectations and can vary depending on the quality and accuracy of the earnings estimates provided by analysts. Therefore, it's important to consider multiple sources of information and conduct thorough research before making investment decisions based solely on earnings surprises.
        </p>
    </BModal>
    <BModal id="modal-center8" centered title="Earning per share(EPS)" ok-only>
        <p class="my-4">
            Earnings per share (EPS) is a financial metric that represents the portion of a company's profit allocated to each outstanding share of its common stock. It is calculated by dividing the company's net income by the total number of outstanding shares.
        </p>
        <p class="my-4">
            EPS is an important indicator of a company's profitability and is widely used by investors, analysts, and financial professionals to assess a company's financial performance and compare it to other companies in the same industry.
        </p>
        <p class="my-4">
            A higher EPS generally indicates that a company is generating more profit per share, which can be favorable for investors. It reflects the company's ability to generate earnings for its shareholders. Conversely, a lower EPS may indicate lower profitability.
        </p>
        <p class="my-4">
            EPS can be reported on a trailing basis, which reflects the earnings over the past 12 months, or on a forward basis, which provides estimates for future earnings. Forward EPS estimates are often based on projections and can be subject to change.
        </p>
        <p class="my-4">
            It's important to note that EPS should be considered in conjunction with other financial metrics and factors when evaluating an investment opportunity. Factors such as revenue growth, profit margins, industry trends, and overall market conditions should also be taken into account.
        </p>
        <p class="my-4">
            EPS can vary across different industries and companies, and it's advisable to compare the EPS of a company to its peers within the same industry for a more meaningful analysis.
        </p>
        <p class="my-4">
            In summary, earnings per share (EPS) represents the portion of a company's profit allocated to each outstanding share of its common stock. It is a key measure of profitability and is used to assess a company's financial performance and compare it to others in the industry.
        </p>
    </BModal>
    <BModal id="modal-center9" centered title="Beta" ok-only>
        <p class="my-4">
            The beta of a stock is a measure of its sensitivity to market movements or changes in the overall market. It quantifies the stock's volatility in relation to a benchmark index, typically the market as a whole. Beta is used to assess the level of systematic risk associated with a particular stock.
        </p>
        <p class="my-4">
            A stock with a beta of 1 indicates that it tends to move in line with the market. If the market increases by 1%, the stock, on average, is expected to increase by 1% as well. A beta greater than 1 implies that the stock is more volatile than the market, and its price movements can be amplified compared to the overall market. Conversely, a beta less than 1 suggests that the stock is less volatile than the market, and its price movements are expected to be less pronounced.
        </p>
        <p class="my-4">
            Beta is calculated through statistical analysis of historical price data, comparing the stock's returns to the benchmark index's returns over a specific period. The beta coefficient can be positive or negative, indicating the direction of the stock's movement relative to the benchmark. A negative beta implies an inverse relationship, meaning the stock tends to move opposite to the market.
        </p>
        <p class="my-4">
            Investors use beta as a tool to assess the risk and potential returns of a stock. A higher beta implies higher market risk and greater potential for price fluctuations. Stocks with betas greater than 1 are considered more volatile, while those with betas less than 1 are considered less volatile.
        </p>
        <p class="my-4">
            It's important to note that beta is not the only factor to consider when evaluating a stock. Other fundamental and qualitative factors, such as a company's financial health, competitive position, and industry outlook, should also be taken into account.
        </p>
        <p class="my-4">
            In summary, the beta of a stock measures its sensitivity to market movements. A beta of 1 indicates that the stock moves in line with the market, while a beta greater than 1 suggests higher volatility, and a beta less than 1 indicates lower volatility. Beta helps investors assess the risk and potential returns of a stock, but it should be considered alongside other factors when making investment decisions.
        </p>
    </BModal>
</template>

<script setup lang="ts">
    import {ref,onMounted} from 'vue';
    import {useRoute, useRouter} from 'vue-router';
    import { jwtDecode } from 'jwt-decode';
    const userName=ref('');
    const route=useRoute();
    const router=useRouter();
    const tokenValue = route.query.token;
    const exp=ref(0);
    onMounted(async()=>{
        // 該頁面為涉密頁面，此段代碼用作密保措施
        const token=route.query.token;
        if(!token) {
            router.push('/beginnerlogin');
        } else {
            localStorage.setItem('token',token);
        }
        const retrieveToken=localStorage.getItem('token')
        if(retrieveToken){
            const type=route.query.type;
            if(type=='github'){
                checkValidGithub();
                // Decode the token
                const decode=jwtDecode(token);
                userName.value=decode.given_name;
                exp.value=decode.exp;
            }else if(type=='google'){
                // 針對homepage的頁面跳轉
                checkValidGoogle();
                // Decode the token
                const decode=jwtDecode(token);
                console.log(decode);
                userName.value=decode.given_name;
                exp.value=decode.exp;
            }
            checkExp();
        }else{
            console.log('a');
            router.push('/beginnerlogin');
        }
    });
    const checkValidGoogle=async function(){
        const token=localStorage.getItem('token');
        const response=await fetch('/api/beginnerlogin/google/check',{
            method: 'POST',
            headers:{
                Authorization: `Bearer ${token}`,
            }
        });
        if (response.ok) {
            const json=await response.json();
            console.log(json.result)
            if(!json.result){
                localStorage.removeItem('token');
                router.push('/beginnerlogin');
            }
        } else {
            localStorage.removeItem('token');
            router.push('/beginnerlogin');
        }
    }
    const checkValidGithub=async function(){
        const token=localStorage.getItem('token');
        const response=await fetch('/api/beginnerlogin/github/check',{
            method: 'POST',
            headers:{
                Authorization: `Bearer ${token}`,
            }
        });
        if (response.ok) {
            const json=await response.json();
            console.log(json.result)
            if(!json.result){
                localStorage.removeItem('token');
                router.push('/beginnerlogin');
            }
        } else {
            localStorage.removeItem('token');
            router.push('/beginnerlogin');
        }
    }
    // 處理登出程序
    const logout= async function() {
        // 將token從localstorage裏面移除
        localStorage.removeItem('token');
        alert('Logout successfully');
        // 回到登陸前的頁面
        router.push('/beginnerlogin');
    };
    const checkExp=async function(){
        var date = new Date();
        var timestamp = Math.floor(date.getTime() / 1000)+28800; // Convert to Unix timestamp
        console.log(timestamp);
        console.log(exp.value)
        if(timestamp>exp.value){
            localStorage.removeItem('token');
            router.push('/beginnerlogin');
        }
    }
</script>