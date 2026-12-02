pipeline {
    agent any

    environment {
        NOMBRE_PROYECTO = "EcoPlantas_GAES"
    }

    stages {
        stage('Checkout') {
            steps {
                echo "========== 1. CHECKOUT Y AUDITORÍA DE CÓDIGO (${NOMBRE_PROYECTO}) =========="
                checkout scm
                sh '''
                    ls -la
                    test -d "selenium-tests"
                    test -f "selenium-tests/pom.xml"
                    test -f "tech-store-lab2/main.py"
                    echo "Repositorio y suite Selenium verificados correctamente."
                '''
            }
        }

        stage('Backend Unit Tests') {
            steps {
                echo "========== 2. PRUEBAS UNITARIAS Y SINTAXIS DE BACKEND =========="
                sh '''
                    set -e
                    echo "Validando sintaxis de archivos Python del proyecto..."
                    find tech-store-lab2 -name "*.py" -exec python3 -m py_compile {} +
                    echo "Validación de sintaxis Python superada."

                    python3 -m venv venv_ci
                    . venv_ci/bin/activate
                    pip install --quiet -r tech-store-lab2/requirements
                    cd tech-store-lab2
                    python -m unittest discover -p "test_*.py" -v
                '''
            }
        }

        stage('Selenium E2E Tests') {
            steps {
                echo "========== 3. EJECUCIÓN DESATENDIDA DE SELENIUM (HEADLESS MODE) =========="
                sh '''
                    set -e
                    . venv_ci/bin/activate
                    export MERCADOPAGO_ACCESS_TOKEN="TEST-ci-token-ecoplantas"
                    export MERCADOPAGO_ENVIRONMENT="test"

                    (
                        cd tech-store-lab2
                        exec ../venv_ci/bin/uvicorn main:app --host 127.0.0.1 --port 8000
                    ) &
                    APP_PID=$!
                    trap 'kill $APP_PID 2>/dev/null || true' EXIT

                    echo "Esperando a que el servidor EcoPlantas responda en http://127.0.0.1:8000..."
                    for i in $(seq 1 30); do
                        if curl -sf http://127.0.0.1:8000/static/index.html > /dev/null; then
                            echo "Servidor EcoPlantas listo."
                            break
                        fi
                        sleep 1
                    done

                    curl -sf http://127.0.0.1:8000/static/index.html > /dev/null

                    cd selenium-tests
                    mvn clean test -Dapp.url=http://127.0.0.1:8000/static/index.html
                '''
            }
        }
    }

    post {
        success {
            echo "[QUALITY GATE SUPERADO]: Las pruebas de backend y Selenium E2E pasaron en VERDE."
        }
        failure {
            echo "[QUALITY GATE FALLIDO]: Se detectó un error. Integración abortada."
        }
        always {
            echo "Guardando registros y reportes de JUnit/Maven (Post Actions)..."
            sh '''
                mkdir -p reportes_ci
                echo "Build #${BUILD_NUMBER} | Proyecto: ${NOMBRE_PROYECTO} | Rama: ${GIT_BRANCH}" > reportes_ci/resumen_ejecucion.txt
            '''
            archiveArtifacts artifacts: 'reportes_ci/**, selenium-tests/target/surefire-reports/**', allowEmptyArchive: true
        }
    }
}
