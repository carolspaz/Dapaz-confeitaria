from flask import Flask, render_template

app = Flask(__name__, static_folder='static', template_folder='templates')

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/bolos')
def bolos():
    return render_template('bolos.html', active_page='bolos', page_title='Bolos e Sabores - DaPaz Confeitaria')

@app.route('/personalizados')
def personalizados():
    return render_template('personalizados.html', active_page='personalizados', page_title='Personalizados - DaPaz Confeitaria')

@app.route('/sobre')
def sobre():
    return render_template('sobre.html', active_page='sobre', page_title='Sobre Nós - DaPaz Confeitaria')

@app.route('/contato')
def contato():
    return render_template('contato.html', active_page='contato', page_title='Contato - DaPaz Confeitaria')

if __name__ == '__main__':
    import os, traceback, logging
    logging.basicConfig(filename='error.log', level=logging.INFO, format='%(asctime)s %(levelname)s %(message)s')
    port = int(os.environ.get('PORT', 5000))
    debug = os.environ.get('FLASK_DEBUG', '1') == '1'
    try:
        app.run(host='0.0.0.0', port=port, debug=debug)
    except KeyboardInterrupt:
        # encerramento por Ctrl+C — comportamento normal
        logging.info('Process terminated by user (KeyboardInterrupt).')
    except Exception as e:
        logging.error('Unhandled exception:\n' + traceback.format_exc())
        raise
